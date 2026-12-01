const cotacaoLar = Number(prompt("Digite a cotação atual do dólar (em R$):"));
const quantidadeDolares = Number(prompt("Digite a quantidade de dólares (US$):"));

const valorEmReais = quantidadeDolares * cotacaoDolar;

console.log(`US$ ${quantidadeDolares.toFixed(2)} equivalem a R$ ${valorEmReais.toFixed(2)}`);