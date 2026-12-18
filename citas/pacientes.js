class Paciente {
    nombre 
    documento 
    edad 
    telefono
    constructor(nombre, documento, edad, telefono) {
        this.nombre = nombre
        this.documento = documento
        this.edad = edad
        this.telefono = telefono
        this.citas = []
    }

    agregarCita(cita) {
        this.citas.push(cita)
    }

    mostrarPaciente() {
        console.log("Nombre: " + this.nombre+ "Documento: " + this.documento+ "Edad: " + this.edad+ "Teléfono: " + this.telefono)
    }
}

export default Paciente