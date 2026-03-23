class ProductManager {
    // Propiedades
    products = [];
    // Constructor
    constructor() {
        this.products = [];
    }
    // Methods
    addProduct(id, name, description, price, stock) {
        if (!id || !name || !description || !price || !stock) {
            console.log("Error: Todos los campos son obligatorios");
            return;
        }
        const nuevoProducto = { id, name, description, price, stock };
        this.products.push(nuevoProducto);
    }

    getProducts() {
        return this.products;
    }

    getProductById(id) {
        const productoEncontrado = this.products.find(p => p.id === id);
        if (productoEncontrado) {
            return productoEncontrado;
        } else {
            console.log("Not found");
        }
    }
}

export default ProductManager;
