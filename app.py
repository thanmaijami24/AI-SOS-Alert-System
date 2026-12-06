from flask import Flask, render_template, request, redirect, url_for
import joblib
import pandas as pd

app = Flask(__name__)

# Load trained ML model
model = joblib.load("accident_model.pkl")


# ---------------- HOME ----------------
@app.route("/")
def home():
    return render_template("index.html")
# ---------------- LOGIN ----------------
@app.route("/login")
def login():
    return render_template("login.html")


# ---------------- REGISTER ----------------
@app.route("/register")
def register():
    return render_template("register.html")


# ---------------- DASHBOARD ----------------
@app.route("/dashboard")
def dashboard():
    return render_template("dashboard.html")


# ---------------- SOS PAGE ----------------
@app.route("/sos")
def sos():
    return render_template("sos.html")

# ---------------- HEALTH PAGE ----------------
@app.route("/health")
def health():
    return render_template("health.html")
@app.route("/gps")
def gps():
    return render_template("gps.html")


# ---------------- PROFILE PAGE ----------------
@app.route("/profile")
def profile():
    return render_template("profile.html")


# ---------------- ACCIDENT INPUT PAGE ----------------
@app.route("/accident")
def accident():
    return render_template("accident.html")


# ---------------- PREDICTION ----------------
@app.route("/predict", methods=["GET", "POST"])
def predict():

    if request.method == "GET":
        return render_template("accident.html")

    speed = int(request.form["speed"])
    weather = int(request.form["weather"])
    road = int(request.form["road"])
    light = int(request.form["light"])
    vehicles = int(request.form["vehicles"])

    sample = pd.DataFrame(
        [[speed, weather, road, light, vehicles]],
        columns=["Speed", "Weather", "RoadType", "Light", "Vehicles"]
    )

    prediction = model.predict(sample)[0]

    return render_template("result.html", prediction=prediction)


# ---------------- LOGOUT ----------------
@app.route("/logout")
def logout():
    return redirect(url_for("home"))
if __name__ == "__main__":
    app.run(debug=True)