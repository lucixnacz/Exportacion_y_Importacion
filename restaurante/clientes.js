class Cliente {
    nombre
    documento
    telefono
    constructor(nombre, documento, telefono) {
        this.nombre = nombre
        this.documento = documento
        this.telefono = telefono
        this.pedidos = []
    }

    agregarPedido(pedido) {
        this.pedidos.push(pedido)
    }

    mostrarCliente() {
        console.log("Nombre: " + this.nombre+ "Documento: " + this.documento+ "Teléfono: " + this.telefono)
    }
}

export default Cliente