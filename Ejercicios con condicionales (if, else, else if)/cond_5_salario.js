// Solicitar salario y aplicar aumento del 10% si gana menos de 3000.
const prompt = require('prompt-sync')();
let salario = parseFloat(prompt("Ingrese el salario actual: "));

if (isNaN(salario) || salario < 0) {
    console.log("Salario inválido.");
} else {
    console.log(`Salario actual: $${salario.toFixed(2)}`);
    if (salario < 3000) {
        let aumento = salario * 0.10;
        let nuevoSalario = salario + aumento;
        console.log(`Aplica aumento del 10%. Nuevo salario: $${nuevoSalario.toFixed(2)}`);
    } else {
        console.log("No aplica aumento. Salario ≥ 3000.");
    }
}