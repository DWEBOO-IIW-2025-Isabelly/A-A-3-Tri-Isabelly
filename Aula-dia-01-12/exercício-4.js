const valor1 = Number(prompt("Digite o primeiro valor:"));
const operador = prompt("Digite o operador (+, -, *, /):").trim();
const valor2 = Number(prompt("Digite o segundo valor:"));

let resultado;

switch (operador) {
  case "+":
    resultado = valor1 + valor2;
    break;
  case "-":
    resultado = valor1 - valor2;
    break;
  case "*":
    resultado = valor1 * valor2;
    break;
  case "/":
    resultado = valor2 !== 0 ? valor1 / valor2 : "Erro: divisão por zero";
    break;
  default:
    resultado = "Operador inválido";
}

console.log(`${valor1} ${operador} ${valor2} = ${resultado}`);