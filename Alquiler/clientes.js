class Cliente {
    nombre 
    documento
    telefono
    constructor(nombre, documento, telefono) {
        this.nombre = nombre
        this.documento = documento
        this.telefono = telefono
        this.alquileres = []
    }

    agregarAlquiler(alquiler) {
        this.alquileres.push(alquiler)
    }

    mostrarCliente() {
        console.log("Nombre: " + this.nombre+ "Documento: " + this.documento+ "Teléfono: " + this.telefono)
    }
}

export default Cliente