let termo = Number(prompt("Digite o primeiro termo da P.G:"));
const razao = Number(prompt("Digite a razão da P.G:"));
const termosPG = [];

for (let i = 0; i < 30; i++) {
  termosPG.push(termo);
  termo *= razao;
}

console.log("30 primeiros termos da P.G:", termosPG.join(", "));