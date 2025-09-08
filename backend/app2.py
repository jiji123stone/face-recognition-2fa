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
app.config["MAIL_PASSWORD"] = "eybztwtsnugoocpt"    # ⚠️ change (mot de passe application)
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


if __name__ == "__main__":
    app.run(debug=True)
