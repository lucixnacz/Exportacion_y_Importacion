class Pedido {
    fecha
    numero
    cliente
    constructor(fecha, numero, cliente) {
        this.fecha = fecha
        this.numero = numero
        this.cliente = cliente
        this.platos = []
    }

    agregarPlato(plato) {
        this.platos.push(plato)
    }

    mostrarPedido() {
        console.log("Fecha: " + this.fecha+ "Número de pedido: " + this.numero+ "Cliente: " + this.cliente.nombre+ "Platos:")

        for (let i = 0; i < this.platos.length; i++) {
            console.log(this.platos[i].nombre)
        }
    }
}

export default Pedido