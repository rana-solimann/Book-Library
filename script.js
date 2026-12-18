const search = document.getElementById("search");
const books = document.querySelectorAll(".book");

search.addEventListener("input", function() {
    books.forEach(function(book) {
        const title = book.querySelector("h2").textContent.toLowerCase();

        if (title.includes(search.value.toLowerCase())) {
            book.style.display = "block";
        } else {
            book.style.display = "none";
        }
    });
});
