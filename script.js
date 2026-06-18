const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");
const catalog = document.getElementById("catalog");

const allCards = Array.from(document.querySelectorAll(".card"));

let currentPage = 1;
const itemsPerPage = 3;

function updateCatalog() {

    const text = searchInput.value.toLowerCase();
    let processedCards = allCards.filter(function(card) {
        const name = card.dataset.name.toLowerCase();
        return name.includes(text);
    });

    if (sortSelect.value === "price-asc") {
        processedCards.sort((a, b) => a.dataset.price - b.dataset.price);
    } else if (sortSelect.value === "price-desc") {
        processedCards.sort((a, b) => b.dataset.price - a.dataset.price);
    } else if (sortSelect.value === "name") {
        processedCards.sort((a, b) => a.dataset.name.localeCompare(b.dataset.name));
    }

    let start = (currentPage - 1) * itemsPerPage;
    let end = start + itemsPerPage;
 
    allCards.forEach(card => card.style.display = "none");

    let cardsToDisplay = processedCards.slice(start, end);
    cardsToDisplay.forEach(card => card.style.display = "flex");

    catalog.innerHTML = "";
    processedCards.forEach(card => catalog.appendChild(card));

    const buttons = document.querySelectorAll(".page-btn");
    buttons.forEach(button => button.classList.remove("active"));
    if (buttons[currentPage - 1]) {
        buttons[currentPage - 1].classList.add("active");
    }
}

searchInput.addEventListener("input", function() {
    currentPage = 1;
    updateCatalog();
});

sortSelect.addEventListener("change", function() {
    updateCatalog();
});

function showPage(page) {
    currentPage = page;
    updateCatalog();
}

updateCatalog();