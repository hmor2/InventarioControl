class Inventario {
    constructor() {
        this.productos = new Map();
    }

    agregar(producto) {
        if(producto.precio <= 0) return { ok: false, mensaje: `El precio del producto ${producto.nombre} no puede ser menor o igual a cero.` };

        if(producto.cantidad <= 0) return { ok: false, mensaje: `La cantidad del producto ${producto.nombre} no puede ser menor o igual a cero.` };
        
        if (this.productos.has(producto.id)) return { ok: false, mensaje: `El producto con ID ${producto.id} ya existe en el inventario.` };
        
        this.productos.set(producto.id, producto);
        return { ok: true, mensaje: `Producto ${producto.nombre} agregado correctamente.` };
    }

}


class Producto {
    constructor(id, nombre, cantidad, precio, categoria) {
        this.id = id;
        this.nombre = nombre;
        this.cantidad = cantidad;
        this.precio = precio;
        this.categoria = categoria;
    }


}       

const inventario = new Inventario();
let tiempoMensaje = null;

function mostrarMensaje(texto, tipo) {
    const mensaje = document.getElementById("mensajeEstado");
    mensaje.textContent = texto;
    mensaje.classList.remove("oculto", "exito", "error");
    mensaje.classList.add(tipo);

    if(tiempoMensaje) clearTimeout(tiempoMensaje);

    tiempoMensaje = setTimeout(() => {
        mensaje.classList.add("oculto");
    }, 3000);
}

function agregarProductos(event){
    event.preventDefault();

    const id = document.getElementById("codigoInput").value.trim();
    const nombre = document.getElementById("nombreInput").value.trim();
    const cantidad = parseInt(document.getElementById("cantidadInput").value);
    const precio = parseFloat(document.getElementById("precioInput").value);
    const categoria = document.getElementById("categoriaInput").value.trim();

    if(!id || !nombre || !categoria) {
        mostrarMensaje("Complete todos los campos necesarios", "error");
        return;
    }

    if(!Number.isFinite(cantidad) || !Number.isFinite(precio)) {
        mostrarMensaje("Cantidad y precio deben ser números válidos", "error");
        return;
    }

    if(!Number.isFinite(cantidad) || cantidad <= 0) {
        mostrarMensaje("La cantidad debe ser un número positivo", "error");
        return;
    }

    if(!Number.isFinite(precio) || precio <= 0) {
        mostrarMensaje("El precio debe ser un número positivo", "error");
        return;
    }

    const producto = new Producto(id, nombre, cantidad, precio, categoria);
    const resultado = inventario.agregar(producto);

    if(resultado.ok) {
        mostrarMensaje(resultado.mensaje, "exito");
        document.getElementById("productoForm").reset();
    } else {
        mostrarMensaje(resultado.mensaje, "error");
    }
}