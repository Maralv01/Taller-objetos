export class Producto {
    constructor(nombre, precio, categoria) {
        this.nombre = nombre;
        this.precio = precio;
        this.categoria = categoria;
    }

    calcularTotal() {
        return this.precio * 1.19;
    }

    aplicarDescuento(porcentaje) {
        let descuento = (this.precio * porcentaje) / 100;
        return this.precio - descuento;
    }

    resumen() {
        return "Nombre: " + this.nombre + " Categoría: " + this.categoria + " Precio: " + this.precio;
    }
}

export class ProductoDigital extends Producto {
    constructor(nombre, precio, categoria, licencia) {
        super(nombre, precio, categoria);
        this.licencia = licencia;
    }

    tarjeta() {
        return this.nombre + " [Licencia: " + this.licencia + "] - Precio: " + this.precio;
    }
}



