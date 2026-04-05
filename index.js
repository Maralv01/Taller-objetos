import { Usuario, UsuarioVIP } from "./Usuario.js";
import { Producto, ProductoDigital } from "./Producto.js";

const admin = new Usuario("Carlos", "admin@tienda.com", "administrador");
const cliente = new Usuario("Ana", "ana@mail.com");
const vip = new UsuarioVIP("Luis", "luis@gold.com", "Gold");

const laptop = new Producto("Laptop", 1000, "Electrónica");
const silla = new Producto("Silla", 200, "Muebles");
const antivirus = new ProductoDigital("Antivirus", 50, "Software", "Anual");
const curso = new ProductoDigital("Curso JS", 80, "Educación", "Permanente");

cliente.desactivar();
console.log(cliente.resumen());

const precioRebajado = laptop.aplicarDescuento(20);
console.log("Precio Laptop con descuento: " + precioRebajado);

const productos = [laptop, silla, antivirus, curso];
productos.forEach(p => {
    if (p.tarjeta) {
        console.log(p.tarjeta());
    } else {
        console.log(p.resumen());
    }
});

const usuarios = [admin, cliente, vip];
usuarios.forEach(u => console.log(u.resumen()));




