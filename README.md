
# Book Library

A small book library website built with HTML, CSS, JavaScript, and Flask.
Browse the collection, search by title, and open a book to see its details.

## Features

- Browse covers and authors for the book collection.
- Search by book title and clear the search.
- Open a book's details, loaded from the Flask API.
- Responsive styling for desktop and mobile screens.

## Requirements

- Python 3.8 or newer

## Project Structure

- `backend/app.py` - Flask application and book-details API.
- `backend/__init__.py` - Backend package marker.
- `index.html` - Home page.
- `book.html` - Book details page.
- `style.css` - Website styling.
- `script.js` - Search and clear functionality.
- `book.js` - Loads the selected book's details.
- `images/` - Book cover images.
- `requirements.txt` - Python dependencies.

## Run Locally

From the project directory, install Flask and start the development server:

```bash
python -m pip install -r requirements.txt
python -m backend.app
```

Open [http://127.0.0.1:5000](http://127.0.0.1:5000) in your browser. Keep the
server running while using the pages; opening the HTML files directly will not
provide the Flask routes or book-details API.

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Book library page |
| `/book?id=<book-id>` | Details page for the selected book |
| `/api/books/<book-id>` | JSON details for a book |

Available book IDs: `atomic-habits`, `rich-dad-poor-dad`, and `the-alchemist`.

## Team

- Rana Soliman
- Sami Khaled
- Bilal Elshafei
- Mina Magdy
- Bishoy Medhat

Open Source course project.