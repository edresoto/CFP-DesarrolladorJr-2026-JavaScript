// Pedir tres números y mostrar cuál es el mayor.
const prompt = require('prompt-sync')();
console.log("Ingrese tres números:");
let n1 = parseFloat(prompt("Número 1: "));
let n2 = parseFloat(prompt("Número 2: "));
let n3 = parseFloat(prompt("Número 3: "));

if (isNaN(n1) || isNaN(n2) || isNaN(n3)) {
    console.log("Asegúrese de ingresar números válidos.");
} else {
    let mayor = n1;
    if (n2 > mayor) mayor = n2;
    if (n3 > mayor) mayor = n3;
    console.log(`El número mayor es: ${mayor}`);
}