function obtenerCarrito() 
{
    let carritoGuardado = localStorage.getItem("carrito");
    if (carritoGuardado === null){
        return [];}
        else{
        return JSON.parse(carritoGuardado);}
}

function cargarProductosCarrito() 
{
    let tabla = document.getElementById("tabla-carrito");
    let carrito =obtenerCarrito();
    

    //este lio es para armar la listita del carrito
    let filasHTML = `
        <tr class="fila-header-carrito">
            <td class="celda-header-tabla-carrito">Nombre del producto</td>
            <td class="celda-header-tabla-carrito">Cantidad</td>
            <td class="celda-header-tabla-carrito">Precio unitario</td>
        </tr>
    `;
    carrito.forEach(producto => {

        filasHTML += `
            <tr>
                <td>${producto.nombre}</td>
                <td>${producto.cantidad}</td>
                <td>${producto.precio}</td>
            </tr>
        `;
    });

    tabla.innerHTML = filasHTML;

}

function limpiarCarrito() 
{
   localStorage.clear()
   alert(`Carrito limpiado correctamente`)
}

// Asociar evento al botón cuando la página carga
window.addEventListener("DOMContentLoaded", () =>
{
    cargarProductosCarrito();
    document.querySelector(".btn-limpiar-carrito").addEventListener("click", limpiarCarrito);
});

