import Paciente from "./pacientes.js"
import Medico from "./medicos.js"
import Cita from "./citas.js"

let medico1 = new Medico("Carlos Pérez" , "123" , "Medicina general" , "3001234567")

medico1.mostrarMedico()

let paciente1 = new Paciente("Juan López","456",20,"3109876543")

let cita1 = new Cita("10/10/2026" , "9:00 AM" , "Dolor de cabeza" , paciente1,medico1)

let cita2 = new Cita("20/10/2026" , "10:00 AM" , "Consulta general" , paciente1,medico1)

paciente1.agregarCita(cita1)
paciente1.agregarCita(cita2)

paciente1.mostrarPaciente()

console.log("Primera cita:")

cita1.mostrarCita()

console.log("Segunda cita:")

cita2.mostrarCita()