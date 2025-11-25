class ProductView {
    constructor() {
        this.productList = document.getElementById('productList');
        this.productForm = document.getElementById('productForm');
        this.productNameInput = document.getElementById('productName');
        this.productPriceInput = document.getElementById('productPrice');
        this.productStockInput = document.getElementById('productStock');
        this.submitBtn = document.getElementById('submitBtn');
    }

    renderProducts(products) {
        if (products.length === 0) {
            this.productList.innerHTML = '<p class="empty-message">Nenhum produto cadastrado</p>';
            return;
        }

        this.productList.innerHTML = products.map(product => `
            <div class="product-item">
                <div class="product-info">
                    <div class="product-name">${product.name}</div>
                    <div class="product-details">
                        R$ ${product.price.toFixed(2)} | Estoque: ${product.stock}
                    </div>
                </div>
                <div class="product-actions">
                    <button class="btn btn-success" onclick="window.controller.addToCart(${product.id})">
                        Adicionar
                    </button>
                    <button class="btn btn-warning" onclick="window.controller.editProduct(${product.id})">
                        Editar
                    </button>
                    <button class="btn btn-danger" onclick="window.controller.deleteProduct(${product.id})">
                        Excluir
                    </button>
                </div>
            </div>
        `).join('');
    }

    getFormData() {
        return {
            name: this.productNameInput.value,
            price: this.productPriceInput.value,
            stock: this.productStockInput.value
        };
    }

    setFormData(product) {
        this.productNameInput.value = product.name;
        this.productPriceInput.value = product.price;
        this.productStockInput.value = product.stock;
        this.submitBtn.textContent = 'Atualizar Produto';
    }

    resetForm() {
        this.productForm.reset();
        this.submitBtn.textContent = 'Adicionar Produto';
    }

    bindProductSubmit(handler) {
        this.productForm.addEventListener('submit', (e) => {
            e.preventDefault();
            handler(this.getFormData());
        });
    }
}