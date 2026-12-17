import { Controller } from "./controller/controller.js"

const storeApp = new Controller()

const form = document.getElementById('newProd')
const inputs = form.querySelectorAll('input[name]')
const inputCod = document.getElementById('cod')

form.addEventListener('focusout', (event) => {
    if (event.target.name) {
        validarCampo(event.target)
    }
})

form.addEventListener('submit', (event) => {
    event.preventDefault()

    for (const input of inputs) {
        validarCampo(input)
    }

    if (!form.checkValidity()) {
        return
    }

    const newProductId = inputCod.value
    const newProductName = document.getElementById('newprod-name').value
    const newPriceName = document.getElementById('newprod-price').value
    const newProductUnits = document.getElementById('modProd-units').value

    storeApp.addProductToStore({
        id: newProductId,
        name: newProductName,
        price: newPriceName,
        units: newProductUnits
    })
})

/**
 * Muestra el mensaje de validación correspondiente debajo de un campo del formulario.
 * @param {HTMLInputElement} input Campo de entrada a validar.
 */
function validarCampo(input) {
    if (input.id) {
        const divError = form.querySelector(`#${input.id} + div`)

        if (divError) {
            divError.textContent = customErrorValidationMessage(input)
        }
    }
}

/**
 * Devuelve el mensaje de error personalizado según el estado de validez del campo.
 * @param {HTMLInputElement} input Campo de entrada evaluado.
 * @returns {string} Mensaje de error o cadena vacía si es válido.
 */
function customErrorValidationMessage(input) {
    if (input.checkValidity()) {
        return ''
    }

    if (input.validity.valueMissing) {
        return 'El campo es obligatorio'
    }

    if (input.validity.patternMismatch) {
        return 'El valor introducido no cumple con lo pedido'
    }

    if (input.validity.rangeUnderflow) {
        return `El valor mínimo es ${input.min}`
    }

    if (input.validity.rangeOverflow) {
        return `El valor máximo es ${input.max}`
    }

    if (input.validity.tooShort) {
        return `Debes introducir al menos ${input.minLength} caracteres`
    }

    if (input.validity.tooLong) {
        return `Debes introducir como máximo ${input.maxLength} caracteres`
    }

    return 'Error en el campo'
}

const storeTable = document.getElementById('store')
storeTable.addEventListener('click', (event) => {
    const fila = event.target.closest('tr')
    if (!fila || !fila.id) return

    const productId = fila.id

    const btnDelete = event.target.closest('.btn-delete')
    const btnUp = event.target.closest('.btn-up')
    const btnDown = event.target.closest('.btn-down')
    const btnEdit = event.target.closest('.btn-edit')

    if (btnDelete) {
        storeApp.deleteProductFromStore(productId)
    } else if (btnUp) {
        storeApp.changeProductStock({ productId: productId, amount: 1 })
    } else if (btnDown) {
        storeApp.changeProductStock({ productId: productId, amount: -1 })
    } else if (btnEdit) {
        const productToEdit = storeApp.store.findProduct(productId)
        if (!productToEdit) return

        storeApp.setEditingProductIdRef(productToEdit.getId)
        storeApp.setOriginalDataRef({
            name: productToEdit.getName,
            price: productToEdit.getPrice,
            units: productToEdit.getUnits
        })

        inputCod.value = productToEdit.getId
        inputCod.disabled = true
        document.getElementById('err-cod').textContent = ''

        document.getElementById('newprod-name').value = productToEdit.getName
        document.getElementById('newprod-price').value = productToEdit.getPrice
        document.getElementById('modProd-units').value = productToEdit.getUnits

        document.getElementById('newProd').querySelector('h2').textContent = "Modificar producto"
        document.getElementById('newProd-btn').textContent = "Cambiar"
    }
})