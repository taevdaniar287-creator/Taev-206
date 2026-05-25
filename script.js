"use strict";

// Улучшенная база данных блюд с описанием и бэйджами
const menuData = [
    { 
        id: 1, 
        name: 'Стейк Рибай Прайм', 
        price: 8500, 
        category: 'meat', 
        badge: 'Хит',
        desc: 'Мраморная говядина зернового откорма. Подается с ароматным маслом на травах и запеченным чесноком.',
        img: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80' 
    },
    { 
        id: 2, 
        name: 'Цезарь с креветками', 
        price: 3800, 
        category: 'vegan', 
        badge: '',
        desc: 'Тигровые креветки гриль, хрустящий ромейн, пармезан выдержки 24 месяца и фирменный домашний соус.',
        img: 'https://images.unsplash.com/photo-1550304943-4f24f54ddde9?auto=format&fit=crop&w=600&q=80' 
    },
    { 
        id: 3, 
        name: 'Трюфельный Бургер', 
        price: 4500, 
        category: 'meat', 
        badge: 'New',
        desc: 'Котлета из блэк ангуса, трюфельный майонез, карамелизированный лук и нежный сыр бри на пышной булочке.',
        img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80' 
    },
    { 
        id: 4, 
        name: 'Авторский Лимонад Юдзу', 
        price: 1800, 
        category: 'drinks', 
        badge: '',
        desc: 'Освежающий микс на основе экзотического цитруса юдзу, свежего эстрагона и газированной родниковой воды.',
        img: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80' 
    },
    { 
        id: 5, 
        name: 'Овощи Гриль с Розмарином', 
        price: 2400, 
        category: 'vegan', 
        badge: '',
        desc: 'Спелые томаты, цукини, сладкий перец и баклажаны, обжаренные на углях с чесночным маслом.',
        img: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80' 
    },
    { 
        id: 6, 
        name: 'Кофе Cold Brew Нитро', 
        price: 1500, 
        category: 'drinks', 
        badge: 'Trend',
        desc: 'Кофе холодной экстракции, насыщенный азотом. Обладает кремовой текстурой и плотной бархатистой пеной.',
        img: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=600&q=80' 
    }
];

// Состояние приложения (читаем из localStorage)
let cart = JSON.parse(localStorage.getItem('restaurantCart')) || [];

// DOM элементы
const menuGrid = document.getElementById('menuGrid');
const searchInput = document.getElementById('searchInput');
const categorySelect = document.getElementById('categorySelect');
const sortSelect = document.getElementById('sortSelect');
const cartCountElement = document.getElementById('cartCount');
const cartModal = document.getElementById('cartModal');
const cartBtn = document.getElementById('cartBtn');
const closeCartBtn = document.getElementById('closeCart');
const cartItemsList = document.getElementById('cartItemsList');
const cartTotalElement = document.getElementById('cartTotal');
const orderForm = document.getElementById('orderForm');
const phoneInput = document.getElementById('userPhone');
const nameInput = document.getElementById('userName');

// --- 1. РЕНДЕР И ФИЛЬТРАЦИЯ ---

function renderMenu(items) {
    menuGrid.innerHTML = '';
    items.forEach(item => {
        const article = document.createElement('article');
        article.className = 'menu-card';
        
        // Создаем бэйдж, если он есть в массиве данных
        const badgeHTML = item.badge ? `<div class="menu-card__badge">${item.badge}</div>` : '';

        article.innerHTML = `
            ${badgeHTML}
            <div class="menu-card__image-wrapper">
                <img src="${item.img}" alt="${item.name}" class="menu-card__image" loading="lazy">
            </div>
            <div class="menu-card__content">
                <h3 class="menu-card__title">${item.name}</h3>
                <p class="menu-card__desc">${item.desc}</p>
                <div class="menu-card__footer">
                    <span class="menu-card__price">${item.price} ₸</span>
                    <button class="menu-card__btn" data-id="${item.id}">В корзину</button>
                </div>
            </div>
        `;
        menuGrid.appendChild(article);
    });
}

function filterAndSortMenu() {
    const searchTerm = searchInput.value.toLowerCase();
    const category = categorySelect.value;
    const sortBy = sortSelect.value;

    let filteredItems = menuData.filter(item => {
        const matchSearch = item.name.toLowerCase().includes(searchTerm) || item.desc.toLowerCase().includes(searchTerm);
        const matchCategory = category === 'all' || item.category === category;
        return matchSearch && matchCategory;
    });

    if (sortBy === 'asc') {
        filteredItems.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'desc') {
        filteredItems.sort((a, b) => b.price - a.price);
    }

    renderMenu(filteredItems);
}

searchInput.addEventListener('input', filterAndSortMenu);
categorySelect.addEventListener('change', filterAndSortMenu);
sortSelect.addEventListener('change', filterAndSortMenu);

// --- 2. УПРАВЛЕНИЕ КОРЗИНОЙ ---

function updateCartUI() {
    cartCountElement.textContent = cart.length;
    cartItemsList.innerHTML = '';
    let total = 0;

    cart.forEach(cartItem => {
        const product = menuData.find(p => p.id === cartItem.id);
        if (product) {
            total += product.price;
            const div = document.createElement('div');
            div.className = 'modal__cart-item';
            div.innerHTML = `<span>${product.name}</span> <span>${product.price} ₸</span>`;
            cartItemsList.appendChild(div);
        }
    });

    cartTotalElement.textContent = total;
}

function saveCart() {
    localStorage.setItem('restaurantCart', JSON.stringify(cart));
    updateCartUI();
}

menuGrid.addEventListener('click', function(e) {
    if (e.target.classList.contains('menu-card__btn')) {
        const productId = parseInt(e.target.getAttribute('data-id'));
        cart.push({ id: productId });
        saveCart();
    }
});

cartBtn.addEventListener('click', () => {
    updateCartUI();
    cartModal.showModal();
});

closeCartBtn.addEventListener('click', () => {
    cartModal.close();
});

// --- 3. МАСКА И ВАЛИДАЦИЯ ФОРМЫ ---

phoneInput.addEventListener('input', function (e) {
    let rawValue = e.target.value.replace(/\D/g, '');
    let formattedValue = '';

    if (!rawValue) {
        e.target.value = '';
        return;
    }
    
    if (rawValue[0] !== '7') {
        rawValue = '7' + rawValue;
    }

    formattedValue = '+7(';
    if (rawValue.length > 1) formattedValue += rawValue.substring(1, 4);
    if (rawValue.length >= 5) formattedValue += ')' + rawValue.substring(4, 7);
    if (rawValue.length >= 8) formattedValue += '-' + rawValue.substring(7, 9);
    if (rawValue.length >= 10) formattedValue += '-' + rawValue.substring(9, 11);

    e.target.value = formattedValue;
});

function showError(input, errorId, message) {
    input.classList.add('form__input--error');
    document.getElementById(errorId).textContent = message;
}

function clearError(input, errorId) {
    input.classList.remove('form__input--error');
    document.getElementById(errorId).textContent = '';
}

orderForm.addEventListener('submit', function (e) {
    e.preventDefault();
    let isValid = true;
    
    const nameRegex = /^[А-Яа-яЁёA-Za-z\s]{2,30}$/; 
    const phoneRegex = /^\+7\(\d{3}\)\d{3}-\d{2}-\d{2}$/;

    if (!nameRegex.test(nameInput.value.trim())) {
        showError(nameInput, 'nameError', 'Пожалуйста, введите имя (от 2 до 30 букв)');
        isValid = false;
    } else {
        clearError(nameInput, 'nameError');
    }

    if (!phoneRegex.test(phoneInput.value.trim())) {
        showError(phoneInput, 'phoneError', 'Введите корректный номер: +7(XXX)XXX-XX-XX');
        isValid = false;
    } else {
        clearError(phoneInput, 'phoneError');
    }

    if (isValid) {
        if (cart.length === 0) {
            alert('Ваша корзина пуста. Добавьте блюда перед оформлением заказа.');
            return;
        }
        
        console.log('Премиум заказ отправлен:', { имя: nameInput.value, телефон: phoneInput.value, блюда: cart });
        orderForm.reset();
        cart = [];
        saveCart();
        cartModal.close();
        alert('Благодарим вас! Заказ успешно передан на кухню.');
    }
});

// Запуск при загрузке страницы
renderMenu(menuData);
updateCartUI();