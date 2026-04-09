document.addEventListener('DOMContentLoaded', () => {
    const grid = document.getElementById('favoriteGrid');
    const emptyMsg = document.getElementById('emptyMsg');
    const searchInput = document.getElementById('searchInput');

    function renderFavorites(searchQuery = '') {
        const favorites = JSON.parse(localStorage.getItem('myFavorites')) || [];
        
        const filtered = favorites.filter(p => 
            p.name.toLowerCase().includes(searchQuery.toLowerCase())
        );

        if (favorites.length === 0) {
            grid.innerHTML = '';
            emptyMsg.style.display = 'block';
            updateCounters();
            return;
        }

        emptyMsg.style.display = 'none';
        grid.innerHTML = '';

        filtered.forEach(p => {
            grid.innerHTML += `
                <div class="product-card">
                    <button class="favorite-btn active" onclick="removeFromFavorites('${p.id}')">
                        ❤
                    </button>
                    <div class="img-container">
                        <img src="${p.image}" alt="${p.name}">
                    </div>
                    <div class="product-name">${p.name}</div>
                    <div class="price-box">
                        <span class="current-price">${p.price.toLocaleString()} ₽</span>
                        ${p.oldPrice ? `<span class="old-price">${p.oldPrice.toLocaleString()} ₽</span>` : ''}
                    </div>
                    <button class="add-to-cart" onclick="addToCartFromFav('${p.id}')">В корзину</button>
                </div>
            `;
        });
        updateCounters();
    }

    window.removeFromFavorites = function(id) {
        let favorites = JSON.parse(localStorage.getItem('myFavorites')) || [];
        favorites = favorites.filter(p => String(p.id) !== String(id));
        localStorage.setItem('myFavorites', JSON.stringify(favorites));
        renderFavorites(searchInput.value); // Перерисовываем
    };

    window.addToCartFromFav = function(id) {
        const favorites = JSON.parse(localStorage.getItem('myFavorites')) || [];
        const product = favorites.find(p => String(p.id) === String(id));
        
        let cart = JSON.parse(localStorage.getItem('myCart')) || [];
        const existing = cart.find(item => String(item.id) === String(id));

        if (existing) {
            existing.quantity++;
        } else {
            cart.push({ ...product, quantity: 1 });
        }

        localStorage.setItem('myCart', JSON.stringify(cart));
        updateCounters();

        const btn = event.target;
        btn.textContent = 'Добавлено!';
        setTimeout(() => btn.textContent = 'В корзину', 1000);
    };

    function updateCounters() {
        const cart = JSON.parse(localStorage.getItem('myCart')) || [];
        const favs = JSON.parse(localStorage.getItem('myFavorites')) || [];
        
        document.getElementById('cartCount').textContent = cart.reduce((s, i) => s + i.quantity, 0);
        document.getElementById('favCount').textContent = favs.length;
    }

    searchInput.addEventListener('input', (e) => {
        renderFavorites(e.target.value);
    });

    renderFavorites();
});