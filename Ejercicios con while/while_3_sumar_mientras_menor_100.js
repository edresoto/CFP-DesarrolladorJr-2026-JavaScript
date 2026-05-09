// Sumar números mientras la suma sea menor a 100
const prompt = require('prompt-sync')();

let suma = 0;
while (suma < 100) {
    console.log(`Suma actual: ${suma}`);
    let entrada = prompt('Ingrese un número para sumar: ');
    let num = parseFloat(entrada);

    if (isNaN(num)) {
        console.log('Entrada inválida, intente de nuevo.');
        continue;
    }
    suma += num;
}
console.log(`La suma alcanzó o superó 100. Total: ${suma}`);