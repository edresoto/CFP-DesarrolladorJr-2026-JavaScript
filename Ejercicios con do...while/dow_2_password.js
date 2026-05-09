// Pedir una contraseña hasta que sea correcta.
const prompt = require('prompt-sync')();
const PASS = "js2026"; // Contraseña de prueba
let input;

do {
    input = prompt("Ingrese la contraseña: ");
    if (input !== PASS) console.log("Contraseña incorrecta.");
} while (input !== PASS);

console.log("Acceso concedido.");