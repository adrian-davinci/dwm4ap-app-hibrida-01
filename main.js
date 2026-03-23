import ProductManager from './ProductManager.js';

const manager = new ProductManager();

manager.addProduct(1, 'Teclado', 'Teclado Mecánico', 25000, 25); //Agregar producto

manager.addProduct(2, 'Mouse', 'Mouse Óptico', 10000, 15); //Agregar producto

manager.addProduct(3, 'Monitor'); // Validar

console.log("Todos los productos:", manager.getProducts()); //Ver productos

console.log("Producto encontrado:", manager.getProductById(1)); // Buscar por id

manager.getProductById(99); // Error
