import { Product } from "./Product.js";

/**
 * Mantiene la lista de productos en memoria y calcula los totales del almacén.
 */
export class Store {

    id = 0
    products = []

    /**
     * Crea una instancia del almacén con su identificador.
     * @param {number} id Identificador del almacén.
     */
    constructor(id) {
        this.id = id
        this.products = []
    }

    /**
     * Devuelve el identificador del almacén.
     * @returns {number} Identificador del almacén.
     */
    get getId() {
        return this.id
    }

    /**
     * Devuelve el array de productos del almacén.
     * @returns {Array<Product>} Listado de productos.
     */
    get getProducts() {
        return this.products
    }

    /**
     * Actualiza el identificador del almacén.
     * @param {number} id Nuevo identificador.
     */
    set setId(id) {
        this.id = id
    }

    /**
     * Busca un producto por su identificador.
     * @param {string|number} productId ID del producto.
     * @returns {Product|undefined} Producto encontrado.
     */
    findProduct(productId) {
        const targetId = String(productId)
        return this.products.find(product => String(product.id) === targetId)
    }

    /**
     * Añade un producto al array del almacén.
     * @param {string|number} id ID del producto.
     * @param {string} name Nombre.
     * @param {number} price Precio unitario.
     * @param {number} units Unidades iniciales.
     * @returns {Product} Producto añadido.
     */
    addProduct(id, name, price, units) {
        const newProduct = new Product(id, name, Number(price), Number(units))
        this.products.push(newProduct)
        return newProduct
    }

    /**
     * Elimina un producto del almacén según su ID.
     * @param {string|number} productId ID del producto.
     * @returns {Array<Product>|null} Producto eliminado o `null`.
     */
    delProduct(productId) {
        const targetId = String(productId)
        const indexProductToDelete = this.products.findIndex(product => String(product.id) === targetId)

        if (indexProductToDelete === -1) {
            return null
        }

        return this.products.splice(indexProductToDelete, 1)
    }

    /**
     * Actualiza las unidades de un producto en el almacén.
     * @param {string|number} productId ID del producto.
     * @param {number} amount Cantidad a sumar o restar.
     * @returns {Product|null} Producto actualizado o `null`.
     */
    changeProductUnits(productId, amount) {
        const productToChange = this.findProduct(productId)

        if (!productToChange) {
            return null
        }

        productToChange.changeUnits(Number(amount))
        return productToChange
    }

    /**
     * Calcula el importe total de todos los productos del almacén.
     * @returns {string} Importe total con dos decimales.
     */
    totalImport() {
        return this.products.reduce((sum, product) => sum + product.productImport(), 0).toFixed(2)
    }

    /**
     * Filtra los productos con menos unidades que el umbral indicado.
     * @param {number} numUnits Límite de unidades.
     * @returns {Array<Product>} Productos con bajo stock.
     */
    underStock(numUnits) {
        return this.products.filter(product => product.units < numUnits)
    }

    /**
     * Devuelve una copia de los productos ordenada de mayor a menor stock.
     * @returns {Array<Product>} Productos ordenados por unidades.
     */
    orderByUnits() {
        const arrayOrderByUnits = [...this.products]
        return arrayOrderByUnits.sort((prod1, prod2) => prod2.getUnits - prod1.getUnits)
    }

    /**
     * Devuelve una copia de los productos ordenada alfabéticamente por nombre.
     * @returns {Array<Product>} Productos ordenados por nombre.
     */
    orderByName() {
        const arrayOrderByName = [...this.products]
        return arrayOrderByName.sort((prod1, prod2) => prod1.getName.localeCompare(prod2.getName))
    }
}