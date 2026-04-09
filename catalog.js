const products = [
    { "id": "1", "name": "Кроссовки Nike Air Force 1", "price": 12990, "oldPrice": 15990, "category": "Обувь", "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600" },
    { "id": "2", "name": "Худи Oversize Supreme", "price": 4590, "oldPrice": 5990, "category": "Одежда", "image": "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600" },
    { "id": "3", "name": "Смартфон CAMON 40 256+8 ГБ черный", "price": 16117, "oldPrice": 20844, "category": "Электроника", "image": "https://alm-basket-cdn-02.geobasket.net/vol4380/part438027/438027960/images/big/1.webp" },
    { "id": "4", "name": "POVA 7 Neo 8+128GB", "price": 12198, "oldPrice": 25976, "category": "Электроника", "image": "https://alm-basket-cdn-02.geobasket.net/vol5290/part529070/529070760/images/big/1.webp" },
    { "id": "5", "name": "Джинсы багги широкие оверсайз", "price": 2479, "oldPrice": 7500, "category": "Одежда", "image": "https://basket-38.wbbasket.ru/vol8339/part833957/833957236/images/big/1.webp" },
    { "id": "6", "name": "Кресло игровое KNIGHT ВОЛК", "price": 7174, "oldPrice": 15900, "category": "Дом", "image": "https://basket-34.wbbasket.ru/vol7213/part721317/721317842/images/big/1.webp" },
    { "id": "7", "name": "Люстра потолочная светодиодная", "price": 2140, "oldPrice": 8457, "category": "Дом", "image": "https://alm-basket-cdn-03.geobasket.net/vol1590/part159078/159078396/images/big/1.webp" },
    { "id": "8", "name": "Шампунь и бальзам для волос", "price": 942, "oldPrice": 1643, "category": "Дом", "image": "https://alm-basket-cdn-03.geobasket.net/vol1750/part175088/175088486/images/big/1.webp" },
    { "id": "9", "name": "Лестница трансформер 4х4", "price": 7415, "oldPrice": 15000, "category": "Дом", "image": "https://alm-basket-cdn-01.geobasket.net/vol1680/part168087/168087349/images/big/1.webp" },
    { "id": "10", "name": "Вертикальный пылесос", "price": 2536, "oldPrice": 40000, "category": "Электроника", "image": "https://alm-basket-cdn-01.geobasket.net/vol3099/part309991/309991264/images/big/1.webp" }
];

function renderProducts(filterCategory = 'all', searchQuery = '') {
    const grid = document.getElementById('productGrid');
    const favorites = JSON.parse(localStorage.getItem('myFavorites')) || [];
    grid.innerHTML = '';

    const filtered = products.filter(p => {
        const matchCategory = filterCategory === 'all' || p.category === filterCategory;
        const matchSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
        return matchCategory && matchSearch;
    });

    filtered.forEach(p => {
        const isFavorite = favorites.some(fav => String(fav.id) === String(p.id));
        grid.innerHTML += `
            <div class="product-card">
                <button class="favorite-btn ${isFavorite ? 'active' : ''}" onclick="toggleFavorite('${p.id}')">
                    ${isFavorite ? '❤' : '❤'}
                </button>
                <div class="img-container">
                    <img src="${p.image}" alt="${p.name}">
                </div>
                <div class="product-name">${p.name}</div>
                <div class="price-box">
                    <span class="current-price">${p.price.toLocaleString()} ₽</span>
                    ${p.oldPrice ? `<span class="old-price">${p.oldPrice.toLocaleString()} ₽</span>` : ''}
                </div>
                <button class="add-to-cart" onclick="addToCart('${p.id}')">В корзину</button>
            </div>
        `;
    });
}

const categoryList = document.getElementById('categoryList');
if (categoryList) {
    categoryList.addEventListener('click', (e) => {
        const item = e.target.closest('.category-item');
        if (!item) return;

        document.querySelectorAll('.category-item').forEach(el => el.classList.remove('active'));
        item.classList.add('active');

        const selectedCategory = item.dataset.category;
        
        document.getElementById('catalogTitle').textContent = item.textContent;

        const searchVal = document.getElementById('searchInput')?.value || '';
        renderProducts(selectedCategory, searchVal);
    });
}

const searchInput = document.getElementById('searchInput');
if (searchInput) {
    searchInput.addEventListener('input', (e) => {
        const activeCatElem = document.querySelector('.category-item.active');
        const activeCat = activeCatElem ? activeCatElem.dataset.category : 'all';
        renderProducts(activeCat, e.target.value);
    });
}

function toggleFavorite(id) {
    const product = products.find(p => String(p.id) === String(id));
    let favorites = JSON.parse(localStorage.getItem('myFavorites')) || [];
    const index = favorites.findIndex(fav => String(fav.id) === String(id));

    if (index > -1) {
        favorites.splice(index, 1);
    } else {
        favorites.push(product);
    }

    localStorage.setItem('myFavorites', JSON.stringify(favorites));
    
    const activeCatElem = document.querySelector('.category-item.active');
    const activeCat = activeCatElem ? activeCatElem.dataset.category : 'all';
    const searchVal = document.getElementById('searchInput')?.value || '';

    renderProducts(activeCat, searchVal);
    updateCounters();
}

function updateCounters() {
    const cart = JSON.parse(localStorage.getItem('myCart')) || [];
    const favs = JSON.parse(localStorage.getItem('myFavorites')) || [];
    
    const cartCount = document.getElementById('cartCount');
    if (cartCount) cartCount.textContent = cart.reduce((s, i) => s + i.quantity, 0);
    
    const favElem = document.getElementById('favCount');
    if (favElem) favElem.textContent = favs.length;
}

function addToCart(id) {
    const product = products.find(p => p.id === id);
    let cart = JSON.parse(localStorage.getItem('myCart')) || [];
    const existing = cart.find(item => item.id === id);
    if (existing) existing.quantity++;
    else cart.push({ ...product, quantity: 1 });
    
    localStorage.setItem('myCart', JSON.stringify(cart));
    updateCounters();
}

document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    updateCounters();
});