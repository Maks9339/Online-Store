document.addEventListener('DOMContentLoaded', () => {
    const grid = document.getElementById('productGrid');
    
    const cartCountElems = document.querySelectorAll('.cart-count');
    const favCountElems = document.querySelectorAll('#favCount'); 

    let cart = JSON.parse(localStorage.getItem('myCart')) || [];
    let favorites = JSON.parse(localStorage.getItem('myFavorites')) || [];

    function updateCounters() {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        
        cartCountElems.forEach(el => {
            el.textContent = totalItems;
        });

        favCountElems.forEach(el => {
            el.textContent = favorites.length;
        });
        
        console.log("Корзина обновлена:", totalItems);
    }

    function createCard(product) {
        const hasDiscount = product.oldPrice && product.oldPrice > product.price;
        const isFavorite = favorites.some(fav => String(fav.id) === String(product.id));
        
        return `
            <div class="product-card" data-product-id="${product.id}">
                <button class="favorite-btn ${isFavorite ? 'active' : ''}" data-id="${product.id}">
                    ${isFavorite ? '❤' : '❤'}
                </button>
                <div class="img-container">
                    <img src="${product.image}" alt="${product.name}">
                </div>
                <div class="product-info">
                    <div class="price-box">
                        <span class="current-price">${product.price.toLocaleString()} ₽</span>
                        ${hasDiscount ? `<span class="old-price">${product.oldPrice.toLocaleString()} ₽</span>` : ''}
                    </div>
                    <h3 class="product-name">${product.name}</h3>
                    <button class="add-to-cart">В корзину</button>
                </div>
            </div>
        `;
    }

    fetch('product.json?' + Date.now())
        .then(res => res.json())
        .then(data => {
            if (!grid) return;
            grid.innerHTML = data.map(p => createCard(p)).join('');
            
            grid.addEventListener('click', (e) => {
                const id = e.target.closest('.product-card')?.dataset.productId;
                if (!id) return;
                const productData = data.find(p => String(p.id) === id);

                if (e.target.classList.contains('add-to-cart')) {
                    addToCart(productData);
                    e.target.textContent = 'Добавлено!';
                    setTimeout(() => e.target.textContent = 'В корзину', 1000);
                }

                if (e.target.classList.contains('favorite-btn')) {
                    toggleFavorite(productData, e.target);
                }
            });
        });

    function toggleFavorite(product, btn) {
        const index = favorites.findIndex(fav => String(fav.id) === String(product.id));
        if (index > -1) {
            favorites.splice(index, 1);
            btn.classList.remove('active');
            btn.textContent = '❤';
        } else {
            favorites.push(product);
            btn.classList.add('active');
            btn.textContent = '❤';
        }
        localStorage.setItem('myFavorites', JSON.stringify(favorites));
        updateCounters();
    }

    function addToCart(productData) {
        cart = JSON.parse(localStorage.getItem('myCart')) || [];
        const productId = String(productData.id);
        const existingItem = cart.find(item => String(item.id) === productId);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({ ...productData, quantity: 1 });
        }
        
        localStorage.setItem('myCart', JSON.stringify(cart));
        updateCounters();
    }
    
    function toggleFavorite(product, btn) {
        favorites = JSON.parse(localStorage.getItem('myFavorites')) || [];
        const index = favorites.findIndex(fav => String(fav.id) === String(product.id));
        
        if (index > -1) {
            favorites.splice(index, 1);
            btn.classList.remove('active');
            btn.textContent = '❤';
        } else {
            favorites.push(product);
            btn.classList.add('active');
            btn.textContent = '❤';
        }
        localStorage.setItem('myFavorites', JSON.stringify(favorites));
        updateCounters();
    }

    updateCounters();
});