/**
 * Representa un producto individual del almacén.
 */
export class Product {

    //Propiedades
    id = 0
    name = ''
    price = 0
    units = 0

    /**
     * Inicializa un producto con sus datos básicos.
     * @param {string|number} [id=0] Identificador del producto.
     * @param {string} [name=''] Nombre del producto.
     * @param {number} [price=0] Precio unitario.
     * @param {number} [units=0] Unidades disponibles.
     */
    //Constructor
    constructor(id = 0, name = '', price = 0, units = 0) {
        this.id = id
        this.name = name
        this.price = price
        this.units = units //al igualar a 0 en el parámetro es darle un valor por defecto
    }

    /**
     * Devuelve el identificador del producto.
     * @returns {string|number} Identificador del producto.
     */
    //Getters y Setters
    get getId() {
        return this.id
    }

    /**
     * Devuelve el nombre del producto.
     * @returns {string} Nombre del producto.
     */
    get getName() {
        return this.name
    }

    /**
     * Devuelve el precio unitario del producto.
     * @returns {number} Precio del producto.
     */
    get getPrice() {
        return this.price
    }

    /**
     * Devuelve las unidades en stock del producto.
     * @returns {number} Unidades del producto.
     */
    get getUnits() {
        return this.units
    }

    /**
     * Actualiza el identificador del producto.
     * @param {string|number} [id=0] Nuevo identificador.
     */
    set setId(id = 0) {
        this.id = id
    }

    /**
     * Actualiza el nombre del producto.
     * @param {string} [name=''] Nuevo nombre.
     */
    set setName(name = '') {
        this.name = name
    }

    /**
     * Actualiza el precio unitario del producto.
     * @param {number} [price=0] Nuevo precio.
     */
    set setPrice(price = 0) {
        this.price = price
    }

    /**
     * Actualiza las unidades del producto.
     * @param {number} [units=0] Nuevas unidades.
     */
    set setUnits(units = 0) {
        this.units = units
    }

    /**
     * Suma o resta unidades evitando que el stock quede en negativo.
     * @param {number} [units=0] Cantidad a sumar o restar.
     * @returns {boolean} `true` si el cambio es válido.
     */
    changeUnits(units = 0) {
        const nuevoStock = this.units + units

        if (nuevoStock < 0) {
            return false
        }

        this.units = nuevoStock
        return true;
    }

    /**
     * Calcula el importe total del producto (`precio * unidades`).
     * @returns {number} Importe total.
     */
    productImport() {
        return this.price * this.units
    }

    /**
     * Devuelve una representación en texto del producto.
     * @returns {string} Texto descriptivo del producto.
     */
    toString() {
        return `${this.name} (${this.units}): ${this.price.toFixed(2)} €/u => ${this.productImport().toFixed(2)} €`
    }

}