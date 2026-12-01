const num = Number(prompt("Digite um número positivo:"));

if (num <= 0 || isNaN(num)) {
  console.log("Digite um número maior que zero.");
} else {
  console.log(`Tabuada de ${num} com múltiplos menores que 1000:`);
  for (let i = 1; num * i < 1000; i++) {
    console.log(`${num} x ${i} = ${num * i}`);
  }
}