const bookTitle = document.getElementById("bookTitle");
const bookAuthor = document.getElementById("bookAuthor");
const bookDescription = document.getElementById("bookDescription");
const bookCover = document.getElementById("bookCover");
const bookError = document.getElementById("bookError");
const bookId = new URLSearchParams(window.location.search).get("id");

async function loadBook() {
    if (!bookId) {
        throw new Error("No book was selected.");
    }

    const response = await fetch(`/api/books/${encodeURIComponent(bookId)}`);
    if (!response.ok) {
        throw new Error(response.status === 404 ? "Book not found." : "Unable to load book details.");
    }

    const book = await response.json();
    bookTitle.textContent = book.title;
    bookAuthor.textContent = `Author: ${book.author}`;
    bookDescription.textContent = book.description;
    bookCover.src = `/assets/${book.image}`;
    bookCover.alt = `${book.title} book cover`;
    bookCover.hidden = false;
}

loadBook().catch((error) => {
    bookTitle.textContent = "Book details unavailable";
    bookError.textContent = error.message;
    bookError.hidden = false;
});
