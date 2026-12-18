import Plato from "./platos.js"
import Cliente from "./clientes.js"
import Pedido from "./pedidos.js"

let hamburguesa = new Plato("Hamburguesa","Comida rápida",15000,"Sí")
let pizza = new Plato("Pizza","Comida rápida",20000,"Sí")

hamburguesa.mostrarPlato()
pizza.mostrarPlato()

let cliente1 = new Cliente("Juan","123","3001234567")

let pedido1 = new Pedido("07/10/2026", 1, cliente1)

let pedido2 = new Pedido("07/10/2026", 2, cliente1)


pedido1.agregarPlato(hamburguesa)
pedido1.agregarPlato(pizza)

pedido2.agregarPlato(hamburguesa)

cliente1.agregarPedido(pedido1)
cliente1.agregarPedido(pedido2)

cliente1.mostrarCliente()

console.log("Primer pedido:")
pedido1.mostrarPedido()

console.log("Segundo pedido:")
pedido2.mostrarPedido()