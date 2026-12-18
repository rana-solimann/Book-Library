const searchInput = document.getElementById("searchInput");
const books = document.querySelectorAll(".book");
const clearButton = document.getElementById("clearSearch");

// Search functionality
searchInput.addEventListener("input", function () {
    books.forEach(function (book) {
        const title = book.querySelector("h2").textContent.toLowerCase();

        if (title.includes(searchInput.value.toLowerCase())) {
            book.style.display = "block";
        } else {
            book.style.display = "none";
        }
    });
});

// Clear search functionality
clearButton.addEventListener("click", function () {
    searchInput.value = "";

    books.forEach(function (book) {
        book.style.display = "block";
    });
});