// Recibir calificación (A-F) y mostrar significado.
const prompt = require('prompt-sync')();
let nota = prompt("Ingrese calificación (A, B, C, D o F): ").toUpperCase().trim();

switch (nota) {
    case 'A': console.log("Excelente"); break;
    case 'B': console.log("Bueno"); break;
    case 'C': console.log("Regular"); break;
    case 'D': console.log("Deficiente"); break;
    case 'F': console.log("Reprobado"); break;
    default: console.log("Calificación no válida.");
}