import os
from flask import Flask, request, jsonify, render_template
import mysql.connector

app = Flask(__name__)

# Database connection
db = mysql.connector.connect(
    host=os.getenv("DB_HOST"),
    user=os.getenv("DB_USER"),
    password=os.getenv("DB_PASSWORD"),
    database=os.getenv("DB_NAME")
)

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/add", methods=["POST"])
def add_student():
    try:
        data = request.get_json()

        cursor = db.cursor()
        cursor.execute(
            "INSERT INTO students (name, phone, branch, roll) VALUES (%s, %s, %s, %s)",
            (data["name"], data["phone"], data["branch"], data["roll"])
        )
        db.commit()

        return jsonify({
            "id": cursor.lastrowid,
            "name": data["name"],
            "phone": data["phone"],
            "branch": data["branch"],
            "roll": data["roll"]
        })

    except Exception as e:
        return jsonify({"error": str(e)})

if __name__ == "__main__":
    app.run(debug=True)