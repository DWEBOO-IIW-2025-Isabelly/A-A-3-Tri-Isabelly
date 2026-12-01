const inicio = Number(prompt("Digite um número inteiro:"));
const fim = inicio + 1000;

const pares = [];
const impares = [];
const multiplo3 = [];
const multiplo4 = [];
const multiplo5 = [];

for (let i = inicio; i <= fim; i++) {
  if (i % 2 === 0) pares.push(i);
  else impares.push(i);

  if (i % 3 === 0) mult3.push(i);
  if (i % 4 === 0) mult4.push(i);
  if (i % 5 === 0) mult5.push(i);
}

console.log("Pares:", pares.join(", "));
console.log("Ímpares:", impares.join(", "));
console.log("Múltiplos de 3:", mult3.join(", "));
console.log("Múltiplos de 4:", mult4.join(", "));
console.log("Múltiplos de 5:", mult5.join(", "));
