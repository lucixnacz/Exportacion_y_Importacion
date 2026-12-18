class Alquiler {
    fechaInicio
    fechaFinal
    cliente
    vehiculo
    constructor(fechaInicio, fechaFinal, cliente, vehiculo) {
        this.fechaInicio = fechaInicio
        this.fechaFinal = fechaFinal
        this.cliente = cliente
        this.vehiculo = vehiculo
    }

    mostrarAlquiler() {
        console.log("Fecha de inicio: " + this.fechaInicio+ "Fecha de finalización: " + this.fechaFinal+ "Cliente: " + this.cliente.nombre+ "Vehículo: " + this.vehiculo.marca+ "Placa: " + this.vehiculo.placa)
    }
}

export default Alquiler