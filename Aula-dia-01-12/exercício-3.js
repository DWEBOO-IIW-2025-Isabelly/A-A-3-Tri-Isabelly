const n1 = Number(prompt("Digite o primeiro número:"));
const n2 = Number(prompt("Digite o segundo número:"));

const soma = n1 + n2;
const produtoDoQuadrado = n1 * (n2 ** 2);
const quadradoDoPrimeiro = n1 ** 2;
const raizDaSomaDosQuadrados = Math.sqrt((n1 ** 2) + (n2 ** 2));
const senoDaDiferenca = Math.sin(n1 - n2);

console.log("a) Soma dos números:", soma);
console.log("b) Produto do 1º pelo quadrado do 2º:", produtoQuadrado);
console.log("c) Quadrado do 1º número:", quadradoPrimeiro);
console.log("d) Raiz quadrada da soma dos quadrados:", raizSomaQuadrados);
console.log("e) Seno da diferença (1º - 2º):", senoDiferenca);