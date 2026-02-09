/**
 * PeatWhisky - Interactive Menu & Cart
 */

// Product Data
const products = [
    {
        id: 1,
        name: "Lagavulin 16 Years",
        origin: "Islay, Scotland",
        price: 48500,
        image: "images/whisky-1.png"
    },
    {
        id: 2,
        name: "Macallan 25 Years",
        origin: "Speyside, Scotland",
        price: 125000,
        image: "images/whisky-2.png"
    },
    {
        id: 3,
        name: "Glenfiddich 21 Years",
        origin: "Speyside, Scotland",
        price: 78900,
        image: "images/whisky-3.jpg"
    },
    {
        id: 4,
        name: "Ardbeg Uigeadail",
        origin: "Islay, Scotland",
        price: 55000,
        image: "images/whisky-4.jpg"
    },
    {
        id: 5,
        name: "Yamazaki 18 Years",
        origin: "Osaka, Japan",
        price: 110000,
        image: "images/whisky-5.png"
    },
    {
        id: 6,
        name: "Highland Park 18",
        origin: "Orkney, Scotland",
        price: 65000,
        image: "images/whisky-6.png"
    }
];

// Cart State
let cart = [];
const WA_NUMBER = "5493517720046";

document.addEventListener('DOMContentLoaded', () => {
    initNavigation();

    // Render content first so observers pick it up
    renderMenu();

    initScrollAnimations();
    initSmoothScroll();

    // New E-commerce Modules
    initCartInteractions();
    loadCartFromStorage();
});

/* ========================================
   Menu Logic
   ======================================== */
function renderMenu() {
    const grid = document.getElementById('menu-grid');
    if (!grid) return;

    grid.innerHTML = products.map(product => `
        <article class="menu-card fade-in">
            <div class="menu-card-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
            </div>
            <div class="menu-card-content">
                <h3 class="menu-card-title">${product.name}</h3>
                <p class="menu-card-origin">${product.origin}</p>
                <p class="menu-card-size">750 ml</p>
                <p class="menu-card-price">$${formatPrice(product.price)}</p>
                <button class="btn-add" onclick="addToCart(${product.id})">
                    Agregar al Carrito
                </button>
            </div>
        </article>
    `).join('');
}

function formatPrice(price) {
    return price.toLocaleString('es-AR');
}

/* ========================================
   Cart Logic
   ======================================== */
window.addToCart = function (productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCartUI();
    saveCart();
    openCart();
};

window.removeFromCart = function (productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
    saveCart();
};

window.updateQuantity = function (productId, change) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        removeFromCart(productId);
    } else {
        updateCartUI();
        saveCart();
    }
};

function updateCartUI() {
    // Update Badge
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartCount = document.getElementById('cart-count');
    if (cartCount) cartCount.textContent = totalItems;

    // Render Items
    const cartItemsContainer = document.getElementById('cart-items');
    if (!cartItemsContainer) return;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="cart-empty">Tu carrito está vacío.</p>';
        document.getElementById('cart-total-price').textContent = '$0';
        return;
    }

    cartItemsContainer.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}" class="cart-item-img">
            <div class="cart-item-details">
                <h4 class="cart-item-title">${item.name}</h4>
                <span class="cart-item-price">$${formatPrice(item.price * item.quantity)}</span>
            </div>
            <div class="cart-item-controls">
                <button class="btn-qty" onclick="updateQuantity(${item.id}, -1)">-</button>
                <span class="item-qty">${item.quantity}</span>
                <button class="btn-qty" onclick="updateQuantity(${item.id}, 1)">+</button>
                <button class="btn-remove" onclick="removeFromCart(${item.id})">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                </button>
            </div>
        </div>
    `).join('');

    // Update Total
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    document.getElementById('cart-total-price').textContent = '$' + formatPrice(totalPrice);
}

function saveCart() {
    localStorage.setItem('peatWhiskyCart', JSON.stringify(cart));
}

function loadCartFromStorage() {
    const saved = localStorage.getItem('peatWhiskyCart');
    if (saved) {
        cart = JSON.parse(saved);
        updateCartUI();
    }
}

/* ========================================
   Cart Interactions (Modal)
   ======================================== */
function initCartInteractions() {
    const cartBtn = document.getElementById('cart-btn');
    const closeBtn = document.getElementById('cart-close');
    const overlay = document.getElementById('cart-modal-overlay');
    const checkoutForm = document.getElementById('checkout-form');

    if (cartBtn) cartBtn.addEventListener('click', openCart);
    if (closeBtn) closeBtn.addEventListener('click', closeCart);

    // Close on overlay click
    if (overlay) {
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) closeCart();
        });
    }

    // Checkout Handler
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', handleCheckout);
    }
}

function openCart() {
    const overlay = document.getElementById('cart-modal-overlay');
    if (overlay) {
        overlay.classList.add('open');
        document.body.style.overflow = 'hidden';
    }
}

function closeCart() {
    const overlay = document.getElementById('cart-modal-overlay');
    if (overlay) {
        overlay.classList.remove('open');
        document.body.style.overflow = '';
    }
}

/* ========================================
   WhatsApp Checkout
   ======================================== */
function handleCheckout(e) {
    e.preventDefault();

    if (cart.length === 0) {
        alert("Agrega productos al carrito antes de finalizar.");
        return;
    }

    const name = document.getElementById('customer-name').value;
    const address = document.getElementById('customer-address').value;
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    // Build Message
    let message = `Hola, quiero realizar un pedido de whiskys.\n\n`;
    message += `Nombre: ${name}\n`;
    message += `Dirección: ${address}\n\n`;
    message += `Pedido:\n`;

    cart.forEach(item => {
        message += `${item.quantity} x ${item.name} – $${formatPrice(item.price * item.quantity)}\n`;
    });

    message += `\nTotal a pagar: $${formatPrice(totalPrice)}\n`;
    message += `Gracias.`;

    // Encode and Open
    const encodedMessage = encodeURIComponent(message);
    const waLink = `https://wa.me/${WA_NUMBER}?text=${encodedMessage}`;

    window.open(waLink, '_blank');
}

/* ========================================
   Navigation & Scroll (Legacy/Shared)
   ======================================== */
function initNavigation() {
    const nav = document.getElementById('nav');
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });

    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navToggle) navToggle.classList.remove('active');
            if (navMenu) navMenu.classList.remove('active');
        });
    });
}

function initScrollAnimations() {
    const fadeElements = document.querySelectorAll('.fade-in');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    fadeElements.forEach(el => observer.observe(el));
}

function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}
