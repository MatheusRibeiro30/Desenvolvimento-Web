// Inicialização da aplicação
const productModel = new ProductModel();
const cartModel = new CartModel();
const productView = new ProductView();
const cartView = new CartView();
const controller = new ShoppingController(productModel, cartModel, productView, cartView);

// Disponibiliza o controller globalmente para os botões HTML
window.controller = controller;

console.log('Aplicação MVC Carrinho de Compras inicializada com sucesso! ✅');