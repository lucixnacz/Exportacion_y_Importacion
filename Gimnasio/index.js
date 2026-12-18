import Cliente from "./clientes.js"
import Entrenador from "./entrenadores.js"
import Rutina from "./rutinas.js"

let entrenador1 = new Entrenador("Carlos","Musculación","3001234567")
entrenador1.mostrarEntrenador()

let rutina1 = new Rutina("Fuerza","Ganar fuerza","60 minutos")

let rutina2 = new Rutina("Cardio","Mejorar resistencia","30 minutos")

rutina1.mostrarRutina()
rutina2.mostrarRutina()

let cliente1 = new Cliente("Juan","123","3101234567",20)
let cliente2 = new Cliente("Maria","456","3207654321",22)

cliente1.agregarRutina(rutina1)
cliente1.agregarRutina(rutina2)

cliente2.agregarRutina(rutina1)

cliente1.mostrarCliente()
cliente2.mostrarCliente()