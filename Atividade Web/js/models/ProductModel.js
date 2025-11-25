class ProductModel {
    constructor() {
        this.products = [
            { id: 1, name: 'Placa de Video RTX 3060', price: 4000.00, stock: 10 },
            { id: 2, name: 'Mouse Red Dragon', price: 229.00, stock: 25 },
            { id: 3, name: 'Teclado Chrome', price: 200.00, stock: 15 },
            { id: 4, name: 'Monitor 27 244ms Acer ', price: 3700.00, stock: 8 },
            { id: 5, name: 'Headset Red Dragon' , price: 470.00, stock: 20}
        ];
        this.nextId = 5;
    }

    getAll() {
        return [...this.products];
    }

    getById(id) {
        return this.products.find(p => p.id === id);
    }

    create(product) {
        const newProduct = {
            id: this.nextId++,
            name: product.name,
            price: parseFloat(product.price),
            stock: parseInt(product.stock)
        };
        this.products.push(newProduct);
        return newProduct;
    }

    update(id, updatedData) {
        const index = this.products.findIndex(p => p.id === id);
        if (index !== -1) {
            this.products[index] = {
                ...this.products[index],
                name: updatedData.name,
                price: parseFloat(updatedData.price),
                stock: parseInt(updatedData.stock)
            };
            return this.products[index];
        }
        return null;
    }

    delete(id) {
        const index = this.products.findIndex(p => p.id === id);
        if (index !== -1) {
            this.products.splice(index, 1);
            return true;
        }
        return false;
    }
}