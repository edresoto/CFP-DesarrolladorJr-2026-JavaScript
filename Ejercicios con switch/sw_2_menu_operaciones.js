// Menú: 1. Sumar, 2. Restar, 3. Multiplicar, 4. Salir
const prompt = require('prompt-sync')();
console.log("\n --- CALCULADORA ---");
console.log("1. Sumar");
console.log("2. Restar");
console.log("3. Multiplicar");
console.log("4. Salir");

let opcion = parseInt(prompt("Opción: "));

switch (opcion) {
    case 1: console.log("Ha elegido: Sumar"); break;
    case 2: console.log("Ha elegido: Restar"); break;
    case 3: console.log("Ha elegido: Multiplicar"); break;
    case 4: console.log("Saliendo..."); break;
    default: console.log("Opción no válida.");
}