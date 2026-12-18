class Rutina {
    nombre
    objetivo
    duracion
    entrenador
    constructor(nombre, objetivo, duracion, entrenador) {
        this.nombre = nombre
        this.objetivo = objetivo
        this.duracion = duracion
        this.entrenador = entrenador
    }

    mostrarRutina() {
        console.log("Nombre: " + this.nombre+ "Objetivo: " + this.objetivo+ "Duración: " + this.duracion+ "Entrenador: " + this.entrenador.nombre)
      
    }
}

export default Rutina