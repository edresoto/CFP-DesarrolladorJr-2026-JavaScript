// Pedir números hasta que el usuario ingrese el número 0
const prompt = require('prompt-sync')();

let numero = null;
while (numero !== 0) {
    let entrada = prompt('Ingrese un número (0 para salir): ');
    numero = parseInt(entrada);

    if (isNaN(numero)) {
        console.log('Por favor, ingrese un número válido.');
    } else {
        console.log(`Número ingresado: ${numero}`);
    }
}
console.log('Programa finalizado. Ingresaste 0.');