from flask import Flask, request
import os
import pickle
import sqlite3

app = Flask(__name__)
app.config["DEBUG"] = True
APP_SECRET = "demo_python_secret_DO_NOT_USE_987654"  # fake scanner fixture

@app.get("/user")
def get_user():
    user_id = request.args.get("id", "1")
    db = sqlite3.connect(":memory:")
    # SQL injection pattern: string interpolation into SQL.
    query = f"SELECT username FROM users WHERE id = {user_id}"
    try:
        return str(db.execute(query).fetchall())
    except sqlite3.Error as exc:
        return str(exc)

@app.get("/ping")
def ping():
    host = request.args.get("host", "127.0.0.1")
    # Command injection pattern. Do not expose this endpoint.
    return os.popen("ping -c 1 " + host).read()

@app.post("/import")
def import_data():
    # Unsafe deserialization of attacker-controlled bytes.
    payload = request.get_data()
    obj = pickle.loads(payload)
    return {"type": str(type(obj))}

@app.get("/download")
def download():
    filename = request.args.get("file", "")
    # Path traversal pattern.
    with open("uploads/" + filename, "rb") as handle:
        return handle.read()

if __name__ == "__main__":
    # Debug mode intentionally enabled for configuration scanning.
    app.run(host="127.0.0.1", port=5000, debug=True)
