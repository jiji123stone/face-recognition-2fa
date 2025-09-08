# app.py
from flask import Flask, Response
import cv2
import face_recognition
import pickle
import numpy as np
from flask_cors import CORS

import random
import datetime
from flask import Flask, request, jsonify
from flask_cors import CORS
from flask_mail import Mail, Message




app = Flask(__name__)
CORS(app)


 

# Configuration Flask-Mail (adapter avec ton compte SMTP)
app.config["MAIL_SERVER"] = "smtp.gmail.com"
app.config["MAIL_PORT"] = 587
app.config["MAIL_USE_TLS"] = True
app.config["MAIL_USERNAME"] = "hajrijawaher512@gmail.com"      # ⚠️ change
app.config["MAIL_PASSWORD"] = "zmypxpjuaxdcized"    # ⚠️ change (mot de passe application)
app.config["MAIL_DEFAULT_SENDER"] = ("Sécurité 2FA", "hajrijawaher512@gmail.com")

mail = Mail(app)

# Stockage temporaire en mémoire (à remplacer par une base si besoin)
otp_storage = {}

# --- API pour demander un code ---
@app.route("/api/request-code", methods=["POST"])
def request_code():
    data = request.get_json()
    email = data.get("email")
    method = data.get("method", "email")

    if not email:
        return jsonify({"error": "Email requis"}), 400

    # Générer un OTP 6 chiffres
    otp = str(random.randint(100000, 999999))
    expiration = datetime.datetime.utcnow() + datetime.timedelta(minutes=5)

    # Sauvegarder OTP temporairement
    otp_storage[email] = {"otp": otp, "expires": expiration}

    if method == "email":
        try:
            msg = Message("Votre code de vérification", recipients=[email])
            msg.body = f"Votre code est : {otp}\nIl expire dans 5 minutes."
            mail.send(msg)
        except Exception as e:
            return jsonify({"error": f"Erreur envoi email : {str(e)}"}), 500

    return jsonify({"message": "Code envoyé avec succès"}), 200


# --- API pour vérifier le code ---
@app.route("/api/verify-code", methods=["POST"])
def verify_code():
    data = request.get_json()
    email = data.get("email")
    otp = data.get("otp")

    if not email or not otp:
        return jsonify({"error": "Email et code requis"}), 400

    record = otp_storage.get(email)
    if not record:
        return jsonify({"error": "Aucun code trouvé, recommencez"}), 400

    if datetime.datetime.utcnow() > record["expires"]:
        return jsonify({"error": "Code expiré"}), 400

    if record["otp"] != otp:
        return jsonify({"error": "Code invalide"}), 400

    # Si tout est bon
    del otp_storage[email]  # Supprimer après usage
    return jsonify({"message": "Code vérifié avec succès"}), 200



# Charger les visages connus
with open('encodings.pkl', 'rb') as f:
    encodeListknown, classNames = pickle.load(f)



cap = cv2.VideoCapture(0)  # Webcam




from flask import jsonify

recognized_name = None  # Variable globale

@app.route('/scan-status')
def scan_status():
    global recognized_name
    if recognized_name:
        name = recognized_name
        recognized_name = None  # Reset after sending
        return jsonify({'status': 'success', 'name': name})
    else:
        return jsonify({'status': 'failed'})
 


def gen_frames():
    global recognized_name
    while True:
        success, imgg = cap.read()
        if not success:
            break

        imgS = cv2.resize(imgg, (0, 0), None, 0.25, 0.25)
        imgS = cv2.cvtColor(imgS, cv2.COLOR_BGR2RGB)
        faceCurrentFrame = face_recognition.face_locations(imgS)
        encodedCurrentFrame = face_recognition.face_encodings(imgS, faceCurrentFrame)

        for encodeFace, faceLoc in zip(encodedCurrentFrame, faceCurrentFrame):
            matchs = face_recognition.compare_faces(encodeListknown, encodeFace)
            faceDis = face_recognition.face_distance(encodeListknown, encodeFace)
            matchIndex = np.argmin(faceDis)

            if matchs[matchIndex]:
                name = classNames[matchIndex].upper()
                recognized_name =  name
                y1, x2, y2, x1 = faceLoc
                y1, x2, y2, x1 = y1*4, x2*4, y2*4, x1*4
                cv2.rectangle(imgg, (x1, y1), (x2, y2), (0, 0, 255), 2)
                cv2.rectangle(imgg, (x1, y2 - 35), (x2, y2), (0, 0, 255), cv2.FILLED)
                cv2.putText(imgg, name, (x1 + 6, y2 - 6), cv2.FONT_HERSHEY_COMPLEX, 1, (255, 255, 255), 2)

        ret, buffer = cv2.imencode('.jpg', imgg)
        frame = buffer.tobytes()
        yield (b'--frame\r\n'
               b'Content-Type: image/jpeg\r\n\r\n' + frame + b'\r\n')
        


@app.route('/video')
def video():
    return Response(gen_frames(), mimetype='multipart/x-mixed-replace; boundary=frame')

if __name__ == "__main__":
    app.run(debug=True)
