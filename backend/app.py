from pathlib import Path

from flask import Flask, abort, jsonify, send_from_directory


PROJECT_ROOT = Path(__file__).resolve().parent.parent

BOOKS = {
    "atomic-habits": {
        "id": "atomic-habits",
        "title": "Atomic Habits",
        "author": "James Clear",
        "description": "A practical guide to building good habits and breaking bad ones.",
        "image": "images/atomicHabits.png",
    },
    "rich-dad-poor-dad": {
        "id": "rich-dad-poor-dad",
        "title": "Rich Dad Poor Dad",
        "author": "Robert Kiyosaki",
        "description": (
            "A personal finance book about two contrasting approaches to money "
            "and financial education."
        ),
        "image": "images/richDadPoorDad.png",
    },
    "the-alchemist": {
        "id": "the-alchemist",
        "title": "The Alchemist",
        "author": "Paulo Coelho",
        "description": (
            "A shepherd travels in search of treasure and discovers lessons "
            "about following his dreams."
        ),
        "image": "images/theAlchemist.png",
    },
}

app = Flask(__name__, static_folder=None)


@app.get("/")
def home():
    return send_from_directory(PROJECT_ROOT, "index.html")


@app.get("/book")
def book_page():
    return send_from_directory(PROJECT_ROOT, "book.html")


@app.get("/api/books/<book_id>")
def get_book(book_id):
    book = BOOKS.get(book_id)
    if book is None:
        abort(404, description="Book not found")
    return jsonify(book)


@app.get("/assets/<path:filename>")
def assets(filename):
    allowed_assets = {
        "style.css",
        "script.js",
        "book.js",
        *(book["image"] for book in BOOKS.values()),
    }
    if filename not in allowed_assets:
        abort(404)
    return send_from_directory(PROJECT_ROOT, filename)


if __name__ == "__main__":
    app.run()
