// Solicitar la edad y mostrar si es mayor o menor de edad.
const prompt = require('prompt-sync')();
let edad = parseInt(prompt("Ingrese su edad: "));

if (isNaN(edad)) {
    console.log("Ingrese un número válido.");
} else if (edad >= 18) {
    console.log("Es mayor de edad.");
} else {
    console.log("Es menor de edad.");
}