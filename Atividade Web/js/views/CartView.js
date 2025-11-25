class CartView {
    constructor() {
        this.cartItems = document.getElementById('cartItems');
        this.cartTotal = document.getElementById('cartTotal');
    }

    renderCart(items, total) {
        if (items.length === 0) {
            this.cartItems.innerHTML = '<p class="empty-message">Carrinho vazio</p>';
            this.cartTotal.innerHTML = '';
            return;
        }

        this.cartItems.innerHTML = items.map(item => `
            <div class="cart-item">
                <div class="cart-item-header">
                    <span class="cart-item-name">${item.product.name}</span>
                    <button class="btn btn-danger" onclick="window.controller.removeFromCart(${item.product.id})">
                        Remover
                    </button>
                </div>
                <div class="cart-controls">
                    <div class="quantity-control">
                        <button class="quantity-btn" onclick="window.controller.updateQuantity(${item.product.id}, ${item.quantity - 1})">-</button>
                        <span class="quantity-display">${item.quantity}</span>
                        <button class="quantity-btn" onclick="window.controller.updateQuantity(${item.product.id}, ${item.quantity + 1})">+</button>
                    </div>
                    <div>
                        <strong>R$ ${(item.product.price * item.quantity).toFixed(2)}</strong>
                    </div>
                </div>
            </div>
        `).join('');

        this.cartTotal.innerHTML = `
            <div class="cart-total">
                <h3>Total</h3>
                <div class="total-value">R$ ${total.toFixed(2)}</div>
            </div>
        `;
    }
}