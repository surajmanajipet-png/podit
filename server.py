from flask import Flask, request, jsonify
import requests
import feedparser
from urllib.parse import unquote

app = Flask(__name__, static_folder="static", static_url_path="")


@app.route("/")
def home():
    return app.send_static_file("index.html")

@app.route("/search")
def search():
    q = request.args.get("q", "")

    r = requests.get(
        "https://itunes.apple.com/search",
        params={
            "term": q,
            "media": "podcast",
            "limit": 30
        }
    )

    return jsonify(r.json()["results"])


@app.route("/episodes")
def episodes():
    rss = unquote(request.args.get("rss"))

    feed = feedparser.parse(rss)

    eps = []

    for e in feed.entries:
        audio = ""
        if e.enclosures:
            audio = e.enclosures[0].href

        eps.append({
            "title": e.title,
            "audio": audio,
            "published": e.get("published", ""),
            "description": e.get("summary", "")
        })

    return jsonify({
        "title": feed.feed.title,
        "episodes": eps
    })


if __name__ == "__main__":
    app.run(debug=True)