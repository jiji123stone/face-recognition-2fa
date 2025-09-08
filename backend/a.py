from flask import Flask, request, jsonify
import random
import smtplib
import ssl
from email.message import EmailMessage
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # Active CORS pour autoriser les requêtes cross-origin (ex: frontend sur autre port)

# Stock temporaire des OTPs {email: otp}
otp_storage = {}
smtp_server = "smtp.gmail.com"
port = 587
# Configuration email (remplace par tes vraies valeurs)
EMAIL_SENDER = 'hajrijawaher512@gmail.com'
EMAIL_PASSWORD = '194008004cab*'  # mot de passe d'application Gmail

# Générer un OTP aléatoire à 6 chiffres
def generate_otp():
    return str(random.randint(100000, 999999))

# Fonction pour envoyer l’OTP par email
def send_otp_email(receiver_email, otp):
    subject = "Votre code de vérification 2FA"
    body = f"Votre code est : {otp}"

    em = EmailMessage()
    em['From'] = EMAIL_SENDER
    em['To'] = receiver_email
    em['Subject'] = subject
    em.set_content(body)

    context = ssl.create_default_context()

    try:
        with smtplib.SMTP_SSL("smtp.gmail.com", 465, context=context) as smtp:
            smtp.login(EMAIL_SENDER, EMAIL_PASSWORD)
            smtp.send_message(em)
        print(f"OTP envoyé à {receiver_email}")
        return True
    except Exception as e:
        print(f"Erreur en envoyant l'email à {receiver_email} : {e}")
        return False

    

# Endpoint 1 : Demander un OTP
@app.route('/api/request-code', methods=['POST'])
def request_code():
    data = request.get_json()
    email = data.get('email')

    if not email:
        return jsonify({'error': 'Email requis'}), 400

    otp = generate_otp()
    otp_storage[email] = otp

    send_otp_email(email, otp)

    return jsonify({'message': 'OTP envoyé par email'}), 200

# Endpoint 2 : Vérifier le code OTP
@app.route('/api/verify-code', methods=['POST'])
def verify_code():
    data = request.get_json()
    email = data.get('email')
    otp = data.get('otp')

    if not email or not otp:
        return jsonify({'error': 'Email et OTP requis'}), 400

    stored_otp = otp_storage.get(email)

    if stored_otp == otp:
        # Optionnel: supprimer OTP après validation pour sécurité
        otp_storage.pop(email, None)
        return jsonify({'message': '2FA réussi ✅'}), 200
    else:
        return jsonify({'error': 'Code incorrect ❌'}), 401
    


# app.py
from flask import Flask, Response
import cv2
import face_recognition
import pickle
import numpy as np
 

# Charger les visages connus
with open('encodings.pkl', 'rb') as f:
    encodeListknown, classNames = pickle.load(f)

cap = cv2.VideoCapture(0)  # Webcam

def gen_frames():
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

 
