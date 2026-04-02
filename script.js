const apiUrl = "https://striveschool-api.herokuapp.com/books";
let allBooks = []; // Array originale
let cart = [];    // Array del carrello

const booksContainer = document.getElementById('books-container');
const searchInput = document.getElementById('search-input');
const cartList = document.getElementById('cart-list');
const cartCount = document.getElementById('cart-count');

// 1. Ottenere i libri dall'API
const fetchBooks = async () => {
    try {
        const response = await fetch(apiUrl);
        allBooks = await response.json();
        renderBooks(allBooks);
    } catch (error) {
        console.error("Errore nel caricamento libri:", error);
    }
};

// 2. Renderizzare i libri (AGGIORNATO con pulsante Dettagli)
const renderBooks = (books) => {
    booksContainer.innerHTML = "";
    books.forEach(book => {
        const isSelected = cart.some(item => item.asin === book.asin);
        
        booksContainer.innerHTML += `
            <div class="col" id="card-${book.asin}">
                <div class="card h-100 ${isSelected ? 'selected-card' : ''}">
                    <img src="${book.img}" class="card-img-top" alt="${book.title}" style="height: 350px; object-fit: cover;">
                    <div class="card-body d-flex flex-column">
                        <h6 class="card-title text-truncate">${book.title}</h6>
                        <p class="card-text fw-bold">${book.price}€</p>
                        <div class="mt-auto">
                            <div class="d-flex justify-content-between mb-2">
                                <button class="btn btn-primary btn-sm" onclick="addToCart('${book.asin}')">Aggiungi</button>
                                <button class="btn btn-outline-secondary btn-sm" onclick="skipBook('${book.asin}')">Salta</button>
                            </div>
                            <a href="dettagli.html?id=${book.asin}" class="btn btn-info btn-sm w-100 text-white">Vedi Dettagli</a>
                        </div>
                    </div>
                </div>
            </div>
        `;
    });
};

// 3. Funzione per aggiungere al carrello
const addToCart = (asin) => {
    const book = allBooks.find(b => b.asin === asin);
    if (book && !cart.some(item => item.asin === asin)) {
        cart.push(book);
        updateCartUI();
        
        // Cambia stile alla card
        const cardElement = document.querySelector(`#card-${asin} .card`);
        if (cardElement) cardElement.classList.add('selected-card');
    }
};

// 4. Gestione Carrello
const updateCartUI = () => {
    cartList.innerHTML = "";
    cart.forEach((item, index) => {
        cartList.innerHTML += `
            <li class="cart-item">
                <small class="text-truncate" style="max-width: 150px;">${item.title}</small>
                <button class="btn btn-link btn-sm text-danger" onclick="removeFromCart(${index}, '${item.asin}')">Rimuovi</button>
            </li>
        `;
    });
    cartCount.innerText = cart.length;
};

const removeFromCart = (index, asin) => {
    cart.splice(index, 1);
    updateCartUI();
    // Rimuovi bordo evidenziato dalla card
    const cardElement = document.querySelector(`#card-${asin} .card`);
    if (cardElement) cardElement.classList.remove('selected-card');
};

const emptyCart = () => {
    cart = [];
    updateCartUI();
    renderBooks(allBooks); // Reset dello stile per tutte le card
};

// 5. Funzione Salta (rimuove la card dal DOM)
const skipBook = (asin) => {
    const element = document.getElementById(`card-${asin}`);
    if (element) element.remove();
};

// 6. Barra di Ricerca
searchInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase();
    if (query.length > 3) {
        const filteredBooks = allBooks.filter(book => 
            book.title.toLowerCase().includes(query)
        );
        renderBooks(filteredBooks);
    } else if (query.length === 0) {
        renderBooks(allBooks);
    }
});

// Inizializzazione
fetchBooks();