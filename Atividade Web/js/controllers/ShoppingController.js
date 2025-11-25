class ShoppingController {
    constructor(productModel, cartModel, productView, cartView) {
        this.productModel = productModel;
        this.cartModel = cartModel;
        this.productView = productView;
        this.cartView = cartView;
        this.editingProductId = null;

        this.init();
    }

    init() {
        this.productView.bindProductSubmit(this.handleProductSubmit.bind(this));
        this.updateViews();
    }

    handleProductSubmit(productData) {
        if (this.editingProductId) {
            this.productModel.update(this.editingProductId, productData);
            this.editingProductId = null;
            this.productView.resetForm();
        } else {
            this.productModel.create(productData);
            this.productView.resetForm();
        }
        this.updateViews();
    }

    editProduct(id) {
        const product = this.productModel.getById(id);
        if (product) {
            this.editingProductId = id;
            this.productView.setFormData(product);
        }
    }

    deleteProduct(id) {
        if (confirm('Deseja realmente excluir este produto?')) {
            this.productModel.delete(id);
            this.cartModel.removeItem(id);
            this.updateViews();
        }
    }

    addToCart(productId) {
        const product = this.productModel.getById(productId);
        if (product && product.stock > 0) {
            const cartItem = this.cartModel.getItems().find(item => item.product.id === productId);
            const currentQuantity = cartItem ? cartItem.quantity : 0;
            
            if (currentQuantity < product.stock) {
                this.cartModel.addItem(product, 1);
                this.updateViews();
            } else {
                alert('Estoque insuficiente!');
            }
        } else {
            alert('Produto sem estoque!');
        }
    }

    removeFromCart(productId) {
        this.cartModel.removeItem(productId);
        this.updateViews();
    }

    updateQuantity(productId, newQuantity) {
        const product = this.productModel.getById(productId);
        if (product && newQuantity <= product.stock && newQuantity >= 0) {
            this.cartModel.updateQuantity(productId, newQuantity);
            this.updateViews();
        } else if (newQuantity > product.stock) {
            alert('Quantidade maior que o estoque disponível!');
        }
    }

    updateViews() {
        const products = this.productModel.getAll();
        const cartItems = this.cartModel.getItems();
        const total = this.cartModel.getTotal();

        this.productView.renderProducts(products);
        this.cartView.renderCart(cartItems, total);
    }
}