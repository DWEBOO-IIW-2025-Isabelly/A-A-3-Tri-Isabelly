let noIntervalo = 0;

for (let i = 1; i <= 50; i++) {
  const num = Number(prompt(`Digite o ${i}º número de 50:`));
  if (num >= 30 && num <= 90) {
    noIntervalo++;
  }
}

console.log(`Quantidade de números entre 30 e 90: ${noIntervalo}`);