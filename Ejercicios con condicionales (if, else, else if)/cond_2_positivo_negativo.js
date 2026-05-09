// Pedir un número y determinar si es positivo o negativo.
const prompt = require('prompt-sync')();
let num = parseFloat(prompt("🔢 Ingrese un número: "));

if (isNaN(num)) {
    console.log("Entrada inválida.");
} else if (num > 0) {
    console.log("El número es positivo.");
} else if (num < 0) {
    console.log("El número es negativo.");
} else {
    console.log("El número es cero.");
}