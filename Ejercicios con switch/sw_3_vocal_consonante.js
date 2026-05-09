// Solicitar letra y determinar si es vocal o consonante.
const prompt = require('prompt-sync')();
let letra = prompt("Ingrese una letra: ").toLowerCase().trim();

if (letra.length !== 1 || !/[a-z]/.test(letra)) {
    console.log("Ingrese una sola letra válida.");
} else {
    switch (letra) {
        case 'a': case 'e': case 'i': case 'o': case 'u':
            console.log("Es una vocal.");
            break;
        default:
            console.log("Es una consonante.");
    }
}