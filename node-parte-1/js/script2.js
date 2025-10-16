/* import { a } from "./script.js"; */
/* "use strict";
a = 4
console.log(a);
 */

var a = 0
function nombre(){
    console.log("Hola, han pasado unos 7 segundos");
}
console.log("Antes del setTimeOut");

function borrarIntervalo(id) {
     clearInterval(id)
}

const identificador  = setTimeout(nombre,7000);

console.log("ID del setTimeOut", identificador);

//clearTimeout(identificador)

console.log("Luego del setTimeOut");

const identificador2 = setInterval(nombre, 3000)
console.log("ID del set Interval: ", identificador2);

//setTimeout(borrarIntervalo(identificador2), 7000)