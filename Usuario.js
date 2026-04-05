export class Usuario {
    constructor(nombre, email, rol = "cliente") {
        this.nombre = nombre;
        this.email = email;
        this.rol = rol;
        this.activo = true;
    }

    saludo() {
        return "Hola, me llamo " + this.nombre + " y mi rol es " + this.rol;
    }

    desactivar() {
        this.activo = false;
        return "Estado: " + this.activo;
    }

    resumen() {
        return this.nombre + " " + this.email + " " + this.rol + " " + (this.activo ? "activo" : "inactivo");
    }
}

export class UsuarioVIP extends Usuario {
    constructor(nombre, email, membresia) {
        super(nombre, email, "VIP");
        this.membresia = membresia;
    }

    saludo() {
        return super.saludo() + " mi nivel de membresía es " + this.membresia;
    }

    beneficios() {
        return "Como miembro " + this.membresia + " tengo envíos gratis";
    }
}


