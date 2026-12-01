const inicio = Number(prompt("Digite um número inteiro:"));
const fim = inicio + 100;

const pares = [];
const impares = [];

for (let i = inicio; i <= fim; i++) {
  if (i % 2 === 0) {
    pares.push(i);
  } else {
    impares.push(i);
  }
}

console.log("Pares:", pares.join(", "));
console.log("Ímpares:", impares.join(", "));