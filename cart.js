document.addEventListener('DOMContentLoaded', () => {
    const cartList = document.getElementById('cartList');
    const summaryBlock = document.getElementById('cartSummaryBlock');
    const totalPriceElem = document.getElementById('totalPrice');
    const checkoutBtn = document.getElementById('checkoutBtn');
    const cartContent = document.getElementById('cartContent');

    function updateCounters() {
        const cart = JSON.parse(localStorage.getItem('myCart')) || [];
        const favorites = JSON.parse(localStorage.getItem('myFavorites')) || [];
        
        const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
        
        const cartBadges = document.querySelectorAll('.cart-count');
        const favBadges = document.querySelectorAll('#favCount');

        cartBadges.forEach(el => el.textContent = cartCount);
        favBadges.forEach(el => el.textContent = favorites.length);
    }

    function renderCart() {
        const cart = JSON.parse(localStorage.getItem('myCart')) || [];

        updateCounters();

        if (cart.length === 0) {
            cartContent.innerHTML = `
                <div style="text-align: center; padding: 50px; grid-column: 1 / -1;">
                    <h2>Корзина пуста :(</h2>
                    <a href="index.html" class="checkout-btn" style="display: inline-block; text-decoration: none; margin-top: 20px;">На главную</a>
                </div>`;
            if (summaryBlock) summaryBlock.style.display = 'none';
            return;
        }

        if (summaryBlock) summaryBlock.style.display = 'block';
        let total = 0;

        cartList.innerHTML = cart.map((item, index) => {
            total += item.price * item.quantity;
            return `
                <div class="cart-item">
                    <img src="${item.image}" alt="${item.name}">
                    <div class="cart-item-info">
                        <h4>${item.name}</h4>
                        <div class="cart-item-price">
                            ${item.price.toLocaleString()} ₽ 
                            <span class="cart-qty" style="color: #868695; font-size: 14px; margin-left: 10px;">x ${item.quantity} шт.</span>
                        </div>
                    </div>
                    <button class="remove-btn" data-index="${index}">Удалить</button>
                </div>
            `;
        }).join('');

        totalPriceElem.textContent = total.toLocaleString();
    }

    if (cartList) {
        cartList.addEventListener('click', (e) => {
            if (e.target.classList.contains('remove-btn')) {
                const index = e.target.getAttribute('data-index');
                let cart = JSON.parse(localStorage.getItem('myCart')) || [];
                cart.splice(index, 1);
                localStorage.setItem('myCart', JSON.stringify(cart));
                
                renderCart();
            }
        });
    }

    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            const total = totalPriceElem.textContent;
            localStorage.removeItem('myCart');

            updateCounters();

            cartContent.innerHTML = `
                <div style="grid-column: 1 / -1; text-align: center; padding: 60px; background: white; border-radius: 16px; box-shadow: var(--shadow-md);">
                    <h2 style="color: var(--primary); margin-bottom: 15px;">Заказ оформлен!</h2>
                    <p style="font-size: 18px;">Сумма заказа: <strong>${total} ₽</strong></p>
                    <p style="color: #868695; margin-top: 10px;">Мы свяжемся с вами в ближайшее время.</p>
                    <a href="index.html" class="checkout-btn" style="display: inline-block; text-decoration: none; margin-top: 30px; width: auto; padding: 15px 40px;">Вернуться в магазин</a>
                </div>`;
        });
    }

    renderCart();
});