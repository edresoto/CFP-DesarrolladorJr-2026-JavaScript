// Solicitar una nota (0 a 100) y mostrar si aprobó o reprobó.
const prompt = require('prompt-sync')();
let nota = parseFloat(prompt("Ingrese la nota (0-100): "));

if (isNaN(nota) || nota < 0 || nota > 100) {
    console.log("Nota inválida. Debe estar entre 0 y 100.");
} else if (nota >= 60) { // Umbral de aprobación: 60
    console.log("¡Aprobado!");
} else {
    console.log("Reprobado.");
}