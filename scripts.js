console.log("scripts.js fungerar!");

let cats = [];
let filteredCats = [];
let currentPage = 1;
const catsPerPage = 10;
let cart = JSON.parse(localStorage.getItem('cart') || '[]');

async function fetchCats() {
    try {
        const response = await fetch('https://api.thecatapi.com/v1/breeds?limit=30');
        cats = await response.json();
        await addMissingImages(cats);
        filteredCats = [...cats];
        displayCats();
        updateCartCount();
    } catch (error) {
        console.error('Error fetching cats:', error);
        document.getElementById('cats-list').innerHTML = '<p>Kunde inte ladda katter. Försök igen senare.</p>';
    }
}

async function addMissingImages(catList) {
    const missing = catList.filter(cat => !cat.image && cat.reference_image_id);
    await Promise.all(missing.map(async cat => {
        try {
            const response = await fetch(`https://api.thecatapi.com/v1/images/${cat.reference_image_id}`);
            const imageData = await response.json();
            if (imageData && imageData.url) {
                cat.image = { url: imageData.url };
            }
        } catch (error) {
            console.warn('Kunde inte hämta bild för', cat.name, error);
        }
    }));
}

function getDefaultCatImage(cat) {
    if (cat.image && cat.image.url) {
        return cat.image.url;
    }

    if (cat.reference_image_id) {
        return `https://cdn2.thecatapi.com/images/${cat.reference_image_id}.jpg`;
    }

    return 'https://via.placeholder.com/300x200?text=No+Image';
}

function getCatImage(cat) {
    const customImages = JSON.parse(localStorage.getItem('customCatImages') || '{}');
    return customImages[cat.id] || getDefaultCatImage(cat);
}

function displayCats() {
    const start = (currentPage - 1) * catsPerPage;
    const end = start + catsPerPage;
    const catsToShow = filteredCats.slice(start, end);

    const catsList = document.getElementById('cats-list');
    catsList.innerHTML = '';

    catsToShow.forEach(cat => {
        const catCard = document.createElement('article');
        catCard.className = 'cat-card';
        const defaultImage = getDefaultCatImage(cat);
        catCard.innerHTML = `
            <img src="${getCatImage(cat)}" alt="${cat.name}" loading="lazy" data-default="${defaultImage}" onerror="this.onerror=null; this.src=this.dataset.default;">
            <h3>${cat.name}</h3>
            <p>Ursprungsland: ${cat.origin}</p>
            <button onclick="addToCart('${cat.id}', '${cat.name}')">Lägg till kundvagn</button>
        `;
        catsList.appendChild(catCard);
    });

    updatePagination();
}

function displayAdmin() {
    const catsList = document.getElementById('cats-list');
    catsList.innerHTML = '';
    const customImages = JSON.parse(localStorage.getItem('customCatImages') || '{}');

    cats.forEach(cat => {
        const catCard = document.createElement('article');
        catCard.className = 'cat-card admin-card';
        catCard.innerHTML = `
            <img src="${getCatImage(cat)}" alt="${cat.name}" loading="lazy" data-default="${getDefaultCatImage(cat)}" onerror="this.onerror=null; this.src=this.dataset.default;">
            <h3>${cat.name}</h3>
            <p>Ursprungsland: ${cat.origin}</p>
            <input type="text" id="img-${cat.id}" value="${customImages[cat.id] || ''}" placeholder="Bild-URL">
            <button onclick="saveImage('${cat.id}')">Spara bild</button>
        `;
        catsList.appendChild(catCard);
    });

    document.getElementById('pagination').style.display = 'none';
}

function saveImage(catId) {
    const customImages = JSON.parse(localStorage.getItem('customCatImages') || '{}');
    const newUrl = document.getElementById(`img-${catId}`).value;
    customImages[catId] = newUrl;
    localStorage.setItem('customCatImages', JSON.stringify(customImages));
    alert('Bild sparad!');
    displayAdmin();
}

function toggleView() {
    const isAdmin = document.body.classList.contains('admin-view');
    if (isAdmin) {
        document.body.classList.remove('admin-view');
        document.getElementById('toggle-btn').textContent = 'Redigera katter';
        document.getElementById('pagination').style.display = 'flex';
        currentPage = 1;
        displayCats();
    } else {
        document.body.classList.add('admin-view');
        document.getElementById('toggle-btn').textContent = 'Visa katter';
        displayAdmin();
    }
}

function searchCats() {
    const query = document.getElementById('search-input').value.toLowerCase();
    filteredCats = cats.filter(cat => cat.name.toLowerCase().includes(query));
    currentPage = 1;
    displayCats();
}

function addToCart(catId, catName) {
    const existingItem = cart.find(item => item.id === catId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ id: catId, name: catName, quantity: 1 });
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    alert(`${catName} tillagd i kundvagnen!`);
}

function updateCartCount() {
    const cartCount = document.getElementById('cart-count');
    if (cartCount) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;
    }
}

function displayCart() {
    const cartList = document.getElementById('cart-list');
    if (!cartList) return;

    cartList.innerHTML = '';
    if (cart.length === 0) {
        cartList.innerHTML = '<p>Din kundvagn är tom.</p>';
        return;
    }

    cart.forEach(item => {
        const cartItem = document.createElement('article');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <h3>${item.name}</h3>
            <p>Antal: ${item.quantity}</p>
            <button onclick="removeFromCart('${item.id}')">Ta bort</button>
        `;
        cartList.appendChild(cartItem);
    });
}

function removeFromCart(catId) {
    cart = cart.filter(item => item.id !== catId);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    displayCart();
}

function submitOrder() {
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const address = document.getElementById('address').value;

    if (!name || !email || !address) {
        alert('Fyll i alla fält!');
        return;
    }

    let orderSummary = `Orderbekräftelse för ${name}:\n\n`;
    cart.forEach(item => {
        orderSummary += `${item.name} - Antal: ${item.quantity}\n`;
    });
    orderSummary += `\nLeveransadress: ${address}\nE-post: ${email}`;

    alert(orderSummary);

    // Rensa kundvagnen efter order
    cart = [];
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    displayCart();
}

function updatePagination() {
    const totalPages = Math.ceil(filteredCats.length / catsPerPage);
    document.getElementById('page-info').textContent = `Sida ${currentPage} av ${totalPages}`;
    document.getElementById('prev-btn').disabled = currentPage === 1;
    document.getElementById('next-btn').disabled = currentPage === totalPages;
}

document.addEventListener('DOMContentLoaded', () => {
    if (document.body.classList.contains('cats')) {
        fetchCats();

        document.getElementById('prev-btn').addEventListener('click', () => {
            if (currentPage > 1) {
                currentPage--;
                displayCats();
            }
        });

        document.getElementById('next-btn').addEventListener('click', () => {
            const totalPages = Math.ceil(filteredCats.length / catsPerPage);
            if (currentPage < totalPages) {
                currentPage++;
                displayCats();
            }
        });

        document.getElementById('toggle-btn').addEventListener('click', toggleView);
        document.getElementById('search-input').addEventListener('input', searchCats);
    }

    if (document.body.classList.contains('cart')) {
        displayCart();
        document.getElementById('order-form').addEventListener('submit', (e) => {
            e.preventDefault();
            submitOrder();
        });
    }

    updateCartCount();
});
