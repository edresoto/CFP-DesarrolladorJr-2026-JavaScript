// Contar cuántos números hay entre 1 y 50 que sean múltiplos de 3
let contador = 0;
for (let i = 1; i <= 50; i++) {
    if (i % 3 === 0) {
        contador++;
    }
}
console.log(`Hay ${contador} múltiplos de 3 entre 1 y 50.`);

