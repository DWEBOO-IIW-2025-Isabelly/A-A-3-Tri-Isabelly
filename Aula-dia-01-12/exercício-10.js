const limite = Number(prompt("Digite um número maior que zero:"));

if (limite <= 0 || isNaN(limite)) {
  console.log("O número deve ser maior que zero.");
} else {
  const grupo = prompt("Escolha o agrupamento:\n1 - Pares\n2 - Ímpares\n3 - Múltiplos de 6").trim();
  const resultado = [];

  for (let i = 1; i <= limite; i++) {
    if (grupo === "1" && i % 2 === 0) resultado.push(i);
    else if (grupo === "2" && i % 2 !== 0) resultado.push(i);
    else if (grupo === "3" && i % 6 === 0) resultado.push(i);
  }

  if (resultado.length === 0) {
    console.log("Para esse grupo de números não foi possível apresentar os valores.");
  } else {
    console.log("Valores encontrados:", resultado.join(", "));
  }
}