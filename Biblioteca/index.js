import Libros from "./Libros.js";
import Prestamo from "./prestamo.js";
import Usuarios from "./usuarios.js";
//instancias
let quijote=new Libros("El Quijote","Norma","Miguel de Cervantes")
let maria=new Libros("La Maria","Norma","Jorge Isaacs")
quijote.verLibro()
maria.verLibro()

let alexa=new Usuarios  ("alexandra", "muñoz", "111","123")
alexa.verInfo()
let prestarQuijoteMaria=new Prestamo(alexa, "2/10/2026","5/10/2026")
prestarQuijoteMaria.registrarLibros(quijote)
prestarQuijoteMaria.registrarLibros(maria)

prestarQuijoteMaria.verLibros()