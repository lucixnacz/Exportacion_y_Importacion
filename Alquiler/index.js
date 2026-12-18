import Vehiculo from "./vehiculos.js"
import Cliente from "./clientes.js"
import Alquiler from "./alquileres.js"

let carro = new Vehiculo("ABC123","Toyota","2024","Carro")

let moto = new Vehiculo("XYZ456","Honda","2023","Moto")

carro.mostrarVehiculo()
moto.mostrarVehiculo()

let cliente1 = new Cliente("Juan","123","3001234567")

let alquiler1 = new Alquiler("07/10/2026","10/10/2026",cliente1,carro)

let alquiler2 = new Alquiler("15/10/2026","18/10/2026",cliente1,moto)

cliente1.agregarAlquiler(alquiler1)
cliente1.agregarAlquiler(alquiler2)

cliente1.mostrarCliente()

console.log("Primer alquiler:")

alquiler1.mostrarAlquiler()

console.log("Segundo alquiler:")

alquiler2.mostrarAlquiler()