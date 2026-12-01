const a = Number(prompt("Digite o valor de A:"));

if (a === 0) {
  console.log("A equação não é do segundo grau (A = 0). Programa encerrado.");
} else {
  const b = Number(prompt("Digite o valor de B:"));
  const c = Number(prompt("Digite o valor de C:"));

  const delta = (b ** 2) - (4 * a * c);

  if (delta < 0) {
    console.log(`Delta = ${delta}. A equação não possui raízes reais. Programa encerrado.`);
  } else if (delta === 0) {
    const x = -b / (2 * a);
    console.log(`Delta = 0. A equação possui apenas uma raiz real: x = ${x}`);
  } else {
    const x1 = (-b + Math.sqrt(delta)) / (2 * a);
    const x2 = (-b - Math.sqrt(delta)) / (2 * a);
    console.log(`Delta = ${delta}. A equação possui duas raízes reais: x1 = ${x1} e x2 = ${x2}`);
  }
}