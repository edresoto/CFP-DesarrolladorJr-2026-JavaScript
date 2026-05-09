// Mostrar un menú al menos una vez y repetir hasta elegir salir.
const prompt = require('prompt-sync')();
let opcion;

do {
    console.log("\n --- MENÚ PRINCIPAL ---");
    console.log("1. Ver información");
    console.log("2. Configuración");
    console.log("3. Salir");
    
    opcion = prompt("Seleccione una opción: ");

    if (opcion === "1") console.log("Mostrando información del sistema...");
    else if (opcion === "2") console.log("Abriendo configuración...");
    else if (opcion !== "3") console.log("Opción no reconocida.");
} while (opcion !== "3");

console.log("Programa finalizado.");