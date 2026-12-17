const API_URL = "http://localhost:3000/productos";

/**
 * Envía una petición HTTP a la API REST y devuelve la respuesta parseada.
 * @param {string} url URL de destino de la petición.
 * @param {Object} [options={}] Opciones de configuración para `fetch`.
 * @returns {Promise<any>} Datos devueltos por el servidor o `true` al eliminar.
 */
async function request(url, options = {}) {
    const response = await fetch(url, options);

    if (!response.ok) {
        throw new Error(`Error ${response.status} del servidor: ${response.statusText}`);
    }

    if (options.method === "DELETE") {
        return true;
    }

    return await response.json();
}

/**
 * Obtiene todos los productos almacenados en el servidor.
 * @returns {Promise<Array<Object>>} Listado de productos.
 */
export async function getAllProductos() {
    return await request(API_URL);
}

/**
 * Crea un nuevo producto en el servidor mediante `POST`.
 * @param {Object} nuevoProd Datos del nuevo producto.
 * @returns {Promise<Object>} Producto creado en el servidor.
 */
export async function addProducto(nuevoProd) {
    return await request(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(nuevoProd)
    });
}

/**
 * Actualiza un producto existente en el servidor mediante `PUT`.
 * @param {string|number} id Identificador del producto.
 * @param {Object} productoActualizado Datos actualizados del producto.
 * @returns {Promise<Object>} Producto actualizado.
 */
export async function updateProducto(id, productoActualizado) {
    return await request(`${API_URL}/${encodeURIComponent(id)}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(productoActualizado)
    });
}

/**
 * Actualiza solo las unidades de un producto en el servidor mediante `PATCH`.
 * @param {string|number} id Identificador del producto.
 * @param {number} units Nuevo valor de unidades.
 * @returns {Promise<Object>} Producto con el stock actualizado.
 */
export async function patchProductoUnits(id, units) {
    return await request(`${API_URL}/${encodeURIComponent(id)}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ units })
    });
}

/**
 * Elimina un producto del servidor mediante `DELETE`.
 * @param {string|number} id Identificador del producto.
 * @returns {Promise<boolean>} `true` si se eliminó correctamente.
 */
export async function delProducto(id) {
    return await request(`${API_URL}/${encodeURIComponent(id)}`, {
        method: "DELETE"
    });
}