//--- Funcion que obtiene el carrito del LocalStorage, lo parsea a un array y lo retorna ---//
function obtenerCarrito() 
{
   let carritoGuardado = localStorage.getItem("carrito");
    if (carritoGuardado === null) {
     return []; 
    } else {
       return JSON.parse(carritoGuardado); 
    } // aca me armo el carrito (se fija si encuentra uno y si no esta lo crea como un array vacio)
}

//--- Funcion que guarda el carrito recibido al LocalStorage, previamente transformado a string ---//
function guardarCarrito(carrito) 
{
    localStorage.setItem("carrito", JSON.stringify(carrito));

}

function sumarAlCarrito(e) 
{
    //--- Obtengo la referencia al elemento clickeado desde en base al evento (Propiedad exclusivamente de todos los Events) ---//
    let elementoClickeado = e.target;
    let tarjeta = elementoClickeado.parentElement;
    let nombreDelProducto = tarjeta.querySelector('.nombre-producto').textContent;
    let precioDelProducto = tarjeta.querySelector('.precio-producto').textContent;

    let carrito = obtenerCarrito();

    //aca hago la validacion y veo si esta repetido el producto asi lo sumo en vez de agregarlo
    let productoEncontrado = carrito.find(producto => producto.nombre === nombreDelProducto);
    if (productoEncontrado) {
        productoEncontrado.cantidad = productoEncontrado.cantidad + 1;
    } else {
        let nuevoProducto = {
            nombre: nombreDelProducto,
            precio: precioDelProducto,
            cantidad: 1
        };


        carrito.push(nuevoProducto);
    }

    alert(`se agregó ${nombreDelProducto} al carrito ;)`);
    guardarCarrito(carrito);
}
    


function restarDelCarrito(e) 
{
 
    let elementoClickeado = e.target;
    let tarjeta = elementoClickeado.parentElement;
    let nombreDelProducto = tarjeta.querySelector('.nombre-producto').textContent;
    let precioDelProducto = tarjeta.querySelector('.precio-producto').textContent;

    let carrito = obtenerCarrito();

    // aca me fijo que si el carrito esta vacio no me lo quieran dejar en negativo
    if (carrito.length === 0 ){ alert (`el carrito ya esta vacío, me vas a romper el programa y voy a llorar`);
        return;}
;
     
     // aca es donde nos fijamos que si ya estaba algo en el carrito le restamos 1 en cantidad
    let productoEncontrado = carrito.find(producto => producto.nombre === nombreDelProducto);
    if (productoEncontrado) {
        productoEncontrado.cantidad = productoEncontrado.cantidad - 1;
                alert (`se eliminó ${nombreDelProducto} del carrito`);
    } else {
        alert (`no hay mas${nombreDelProducto} en el carrito`);
        }
        
    // el mini filtro que va a estar mirando que cuando se vacie el carrito de 
    //un producto en especial, (quede en 0) el producto salga de la lista)
    carrito= carrito.filter(producto => producto.cantidad >0);

    guardarCarrito(carrito);
 
}
    
    

  

//--- [EVENTOS] Asociacion del evento "click" a los botones "+" y "-" con la funcion manejadora del evento ---//
window.addEventListener("DOMContentLoaded", () => 
{
    const botonesSumar = document.querySelectorAll(".btn-sumar-a-carrito");
    const botonesRestar = document.querySelectorAll(".btn-restar-a-carrito");

    botonesSumar.forEach(btn => btn.addEventListener("click", sumarAlCarrito));
    botonesRestar.forEach(btn => btn.addEventListener("click", restarDelCarrito));
});
