class Entrenador {
    nombre
    especialidad
    telefono
    constructor(nombre, especialidad, telefono) {
        this.nombre = nombre
        this.especialidad = especialidad
        this.telefono = telefono
    }

    mostrarEntrenador() {
        console.log("Nombre: " + this.nombre+ "Especialidad: " + this.especialidad+ "Teléfono: " + this.telefono)
     
    }
}

export default Entrenador