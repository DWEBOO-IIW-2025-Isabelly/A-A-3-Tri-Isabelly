let termo = Number(prompt("Digite o primeiro termo da P.A:"));
const razao = Number(prompt("Digite a razão da P.A:"));
const termosPA = [];

for (let i = 0; i < 30; i++) {
  termosPA.push(termo);
  termo += razao;
}

console.log("30 primeiros termos da P.A:", termosPA.join(", "));