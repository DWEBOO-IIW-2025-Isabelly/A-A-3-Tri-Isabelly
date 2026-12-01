let somaPares = 0;
let somaImpares = 0;

for (let i = 1; i <= 20; i++) {
  const num = Number(prompt(`Digite o ${i}º número de 20:`));
  if (num % 2 === 0) {
    somaPares += num;
  } else {
    somaImpares += num;
  }
}

console.log(`Soma dos pares: ${somaPares}`);
console.log(`Soma dos ímpares: ${somaImpares}`);