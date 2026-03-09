from like import Flask, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

likes = {
"kolak": 0,
"esbuah": 0,
"kurma": 0,
"cendol": 0,
"pisanggoreng": 0
}

@app.route("/like/<menu>", methods=["POST"])
def add_like(menu):

    if menu in likes:
        likes[menu] += 1

    return jsonify({"likes": likes[menu]})


@app.route("/likes/<menu>")
def get_likes(menu):

    return jsonify({"likes": likes.get(menu,0)})


if __name__ == "__main__":

    app.run(debug=True)
