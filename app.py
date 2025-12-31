from flask import Flask, render_template, request, jsonify

app = Flask(__name__)

responses = {
    "happy": "You're glowing today ✨",
    "sad": "It's okay to feel low sometimes 💙",
    "stressed": "Take a deep breath 🌿",
    "tired": "Rest is also productivity 😴",
    "excited": "That energy is contagious 🚀"
}

@app.route("/")
def home():
    return render_template("index.html")


@app.route("/mood", methods=["POST"])
def mood():
    data = request.json
    mood = data.get("mood")
    return jsonify({
        "message": responses.get(mood, "Stay positive 💛")
    })


if __name__ == "__main__":
    app.run(debug=True)
