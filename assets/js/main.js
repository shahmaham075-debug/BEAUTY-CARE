// Main JavaScript for Simplon's Beauty Care

document.addEventListener('DOMContentLoaded', function() {
    updateCartCount();
});

// Cart Logic
function getCart() {
    const cart = localStorage.getItem('simplonCart');
    return cart ? JSON.parse(cart) : [];
}

function saveCart(cart) {
    localStorage.setItem('simplonCart', JSON.stringify(cart));
    updateCartCount();
}

function addToCart(product) {
    const cart = getCart();
    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    saveCart(cart);
    alert('Product added to cart!');
}

function updateCartCount() {
    const cart = getCart();
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    const badge = document.getElementById('cart-count');
    if (badge) {
        badge.textContent = count;
        badge.style.display = count > 0 ? 'inline-block' : 'none';
    }
}

// Format currency
function formatCurrency(amount) {
    return '$' + amount.toFixed(2);
}
