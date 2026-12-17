/**
 * Actualiza la tabla de productos, el importe total y los mensajes en el DOM.
 */
export class View {

    /**
     * Obtiene las referencias del DOM para mensajes, total y cuerpo de la tabla.
     */
    constructor() {
        this.msg = document.getElementById('messages')
        this.total = document.getElementById('total')
        this.table = document.getElementById('store').getElementsByTagName('tbody')[0]
    }

    /**
     * Añade una nueva fila con los datos y botones de acción de un producto.
     * @param {Object} prod Producto a mostrar en la tabla.
     */
    renderNewProduct(prod) {
        let newRow = this.table.insertRow()
        newRow.setAttribute('id', prod.getId)
        newRow.insertCell().textContent = prod.getId
        newRow.insertCell().textContent = prod.getName
        newRow.insertCell().textContent = prod.getUnits
        newRow.insertCell().textContent = prod.getPrice + " €"
        newRow.insertCell().textContent = prod.productImport().toFixed(2) + " €"

        let actionsCell = newRow.insertCell()
        actionsCell.innerHTML = `
            <span class="acciones-iconos">
                <span class="btn-up" title="Subir">⬆️</span>
                <span class="btn-down" title="Bajar">⬇️</span>
                <span class="btn-edit" title="Editar">✏️</span>
                <span class="btn-delete" title="Eliminar">🗑️</span>
            </span>
        `
    }

    /**
     * Elimina de la tabla la fila correspondiente al producto indicado.
     * @param {string|number} productId ID del producto eliminado.
     */
    renderDelProduct(productId) {
        const rowToDelete = document.getElementById(productId)

        if (rowToDelete) {
            rowToDelete.remove()
        }
    }

    /**
     * Actualiza las celdas de unidades e importe total tras un cambio de stock.
     * @param {Object} prod Producto con el stock actualizado.
     */
    renderChangeStock(prod) {
        const rowToModify = document.getElementById(prod.getId)
        if (!rowToModify) return

        rowToModify.cells[2].textContent = prod.getUnits
        rowToModify.cells[4].textContent = prod.productImport().toFixed(2) + " €"
    }

    /**
     * Actualiza los datos visibles de una fila al editar un producto.
     * @param {Object} prod Producto editado.
     */
    renderEditProduct(prod) {
        const rowToModify = document.getElementById(prod.getId)
        if (!rowToModify) return

        rowToModify.cells[1].textContent = prod.getName
        rowToModify.cells[2].textContent = prod.getUnits
        rowToModify.cells[3].textContent = prod.getPrice + " €"
        rowToModify.cells[4].textContent = prod.productImport().toFixed(2) + " €"
    }

    /**
     * Actualiza el texto con el importe total del almacén.
     * @param {string|number} num Importe total acumulado.
     */
    renderStoreImport(num) {
        this.total.textContent = `Total: ${num} €`
    }

    /**
     * Muestra un mensaje de error temporal en la pantalla.
     * @param {string} message Texto del error.
     */
    renderErrorMessage(message) {
        const errorDiv = document.createElement('div')
        errorDiv.className = 'col-sm-12 alert alert-danger'
        errorDiv.innerHTML = `
        <span>${message}</span>
        <button type="button" class="btn-close" aria-label="Close" onclick="this.parentElement.remove()"></button>
        `
        this.msg.append(errorDiv)

        setTimeout(() => {
            errorDiv.remove()
        }, 3000)
    }

}