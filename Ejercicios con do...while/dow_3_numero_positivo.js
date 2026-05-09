// Solicitar un número positivo; repetir mientras sea negativo.
const prompt = require('prompt-sync')();
let numero;

do {
    let entrada = prompt("Ingrese un número positivo: ");
    numero = parseFloat(entrada);
    
    if (isNaN(numero)) {
        console.log("Entrada inválida. Ingrese un número.");
        numero = -1; // Fuerza la repetición
    } else if (numero < 0) {
        console.log("El número no puede ser negativo.");
    }
} while (numero < 0);

console.log(`Número válido ingresado: ${numero}`);