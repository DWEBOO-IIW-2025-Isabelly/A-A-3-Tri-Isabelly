function menuDeOpcoes() {
  const textoDoMenu =
    "Escolha a opção de pagamento:\n" +
    "a) À vista com 10% de desconto\n" +
    "b) Em 2 vezes (preço da etiqueta)\n" +
    "c) De 3 até 10 vezes com 3% de juros ao mês (compras acima de R$ 100,00)";
  return prompt(textoMenu).trim().toLowerCase();
}

function opcaoAVista(total) {
  const valorFinal = total * 0.90;
  console.log(`Pagamento à vista (10% de desconto): R$ ${valorFinal.toFixed(2)}`);
}

function opcaoEmDuasVezes(total) {
  const parcela = total / 2;
  console.log(`Pagamento em 2x de R$ ${parcela.toFixed(2)} | Total: R$ ${total.toFixed(2)}`);
}

function opcaoParcelado(total) {
  if (total <= 100) {
    console.log("Opção disponível somente para compras acima de R$ 100,00.");
    return;
  }

  const parcelas = Number(prompt("Em quantas vezes deseja parcelar (3 a 10)?"));
  if (parcelas < 3 || parcelas > 10 || !Number.isInteger(parcelas)) {
    console.log("Número de parcelas inválido.");
    return;
  }

  const valorTotalComJuros = total * Math.pow(1 + 0.03, parcelas);
  const valorParcela = valorTotalComJuros / parcelas;
  console.log(
    `Pagamento em ${parcelas}x de R$ ${valorParcela.toFixed(2)} | Total com juros: R$ ${valorTotalComJuros.toFixed(2)}`
  );
}

const totalGasto = Number(prompt("Digite o total gasto pelo cliente (R$):"));
const opcaoEscolhida = menuOpcoes();

switch (opcaoEscolhida) {
  case "a":
    opcaoAVista(totalGasto);
    break;
  case "b":
    opcaoEmDuasVezes(totalGasto);
    break;
  case "c":
    opcaoParcelado(totalGasto);
    break;
  default:
    console.log("Opção de pagamento inválida.");
}