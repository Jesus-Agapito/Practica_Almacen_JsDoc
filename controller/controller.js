import { View } from "../view/view.js";
import { Store } from "../model/Store.js";
import {
    getAllProductos,
    addProducto,
    updateProducto,
    patchProductoUnits,
    delProducto
} from "../server/fetch.js";

/**
 * Coordina el modelo `Store`, la vista `View` y las peticiones a la API REST.
 */
export class Controller {

    /**
     * Inicializa modelo y vista, carga los datos iniciales y configura el botón de reset.
     */
    constructor() {
        this.store = new Store(1);
        this.view = new View();

        let editingProductId = null;
        let originalProductData = null;

        this.loadProductsFromServer();

        document.getElementById('newProd-reset').addEventListener('click', (e) => {
            if (editingProductId !== null && originalProductData) {
                e.preventDefault();
                document.getElementById('newprod-name').value = originalProductData.name;
                document.getElementById('newprod-price').value = originalProductData.price;
                document.getElementById('modProd-units').value = originalProductData.units;
            } else {
                document.getElementById('cod').disabled = false;
                document.getElementById('newProd').querySelector('h2').textContent = "Nuevo producto";
                document.getElementById('newProd-btn').textContent = "Añadir";
            }
        });

        this.editingProductIdRef = () => editingProductId;
        this.setEditingProductIdRef = (val) => { editingProductId = val; };
        this.setOriginalDataRef = (val) => { originalProductData = val; };
    }

    /**
     * Carga los productos desde el servidor y actualiza modelo y vista.
     * @returns {Promise<void>}
     */
    async loadProductsFromServer() {
        try {
            const data = await getAllProductos();

            data.forEach(prodData => {
                const newProd = this.store.addProduct(
                    prodData.id,
                    prodData.name,
                    Number(prodData.price),
                    Number(prodData.units)
                );
                this.view.renderNewProduct(newProd);
            });

            this.view.renderStoreImport(this.store.totalImport());
        } catch {
            this.view.renderErrorMessage("No se pudo conectar con el servidor");
        }
    }

    /**
     * Crea un producto nuevo (`POST`) o guarda uno editado (`PUT`) si el servidor responde bien.
     * @param {Object} productData Datos del producto.
     * @returns {Promise<void>}
     */
    async addProductToStore({ id, name, price, units = 0 }) {
        const numPrice = Number(price);
        const finalUnits = (units === "" || units === undefined || units === null) ? 0 : Number(units);
        const editingId = this.editingProductIdRef ? this.editingProductIdRef() : null;

        if (!name || price === "" || price === undefined || price === null || Number.isNaN(numPrice)) {
            this.view.renderErrorMessage("Falta información para guardar el producto");
            return;
        }

        try {
            if (editingId !== null) {
                const updatedData = await updateProducto(editingId, {
                    id: editingId,
                    name,
                    price: numPrice,
                    units: finalUnits
                });

                const productToModify = this.store.findProduct(editingId);
                if (productToModify) {
                    productToModify.setName = updatedData.name;
                    productToModify.setPrice = Number(updatedData.price);
                    productToModify.setUnits = Number(updatedData.units);
                    this.view.renderEditProduct(productToModify);
                }

                this.setEditingProductIdRef(null);
                this.setOriginalDataRef(null);
                document.getElementById('cod').disabled = false;
                document.getElementById('newProd').querySelector('h2').textContent = "Nuevo producto";
                document.getElementById('newProd-btn').textContent = "Añadir";
                document.getElementById('newProd').reset();
                this.view.renderStoreImport(this.store.totalImport());
            } else {
                const payload = {
                    name,
                    price: numPrice,
                    units: finalUnits
                };

                if (id !== undefined && String(id).trim() !== "") {
                    payload.id = String(id).trim();
                }

                const newProdData = await addProducto(payload);
                const newProd = this.store.addProduct(
                    newProdData.id,
                    newProdData.name,
                    Number(newProdData.price),
                    Number(newProdData.units)
                );

                this.view.renderNewProduct(newProd);
                this.view.renderStoreImport(this.store.totalImport());
                document.getElementById('newProd').reset();
            }
        } catch {
            this.view.renderErrorMessage(
                editingId !== null ? "Error al modificar el producto" : "Error al añadir el producto"
            );
        }
    }

    /**
     * Pide confirmación y elimina un producto del servidor, el almacén y la vista.
     * @param {string|number} productId ID del producto a eliminar.
     * @returns {Promise<void>}
     */
    async deleteProductFromStore(productId) {
        const productToDelete = this.store.findProduct(productId);

        if (!productToDelete) {
            this.view.renderErrorMessage("No se ha encontrado ningún producto asociado con el ID de producto introducido");
            return;
        }

        const firstConfirm = window.confirm(
            `Se va a proceder a la eliminación del producto: ${productToDelete.getId} - ${productToDelete.getName}. ¿Desea continuar?`
        );

        if (!firstConfirm) {
            return;
        }

        if (productToDelete.getUnits > 0) {
            const secondConfirm = window.confirm(
                `El producto ${productToDelete.getId} tiene ${productToDelete.getUnits} unidades en el almacén. Si continúa con la operación, desaparecerán también las unidades. ¿Confirma la eliminación del producto?`
            );

            if (!secondConfirm) {
                return;
            }
        }

        try {
            await delProducto(productToDelete.getId);

            this.store.delProduct(productToDelete.getId);
            this.view.renderDelProduct(productToDelete.getId);
            this.view.renderStoreImport(this.store.totalImport());
        } catch {
            this.view.renderErrorMessage("Error al eliminar el producto");
        }
    }

    /**
     * Modifica el stock de un producto en el servidor (`PATCH`) y actualiza la interfaz.
     * @param {Object} stockChange Datos del cambio de stock.
     * @returns {Promise<void>}
     */
    async changeProductStock({ productId, amount }) {
        if (amount === undefined) {
            this.view.renderErrorMessage("Falta información para poder modificar un producto");
            return;
        }

        const productToModify = this.store.findProduct(productId);

        if (!productToModify) {
            this.view.renderErrorMessage("No se ha encontrado ningún producto asociado con el ID de producto introducido");
            return;
        }

        const newUnits = productToModify.getUnits + Number(amount);
        if (newUnits < 0) {
            this.view.renderErrorMessage(
                `No se ha podido modificar el producto con ID ${productId}, revise la cantidad actual en el almacén`
            );
            return;
        }

        try {
            const updatedData = await patchProductoUnits(productToModify.getId, newUnits);

            productToModify.setUnits = Number(updatedData.units);
            this.view.renderChangeStock(productToModify);
            this.view.renderStoreImport(this.store.totalImport());
        } catch {
            this.view.renderErrorMessage("ERROR al modificar un producto");
        }
    }
}