const c1 = prompt("1º Trimestre - Conceito (A, B, C ou D):").trim().toUpperCase();
const f1 = Number(prompt("1º Trimestre - Frequência (0 a 100):"));

const c2 = prompt("2º Trimestre - Conceito (A, B, C ou D):").trim().toUpperCase();
const f2 = Number(prompt("2º Trimestre - Frequência (0 a 100):"));

const c3 = prompt("3º Trimestre - Conceito (A, B, C ou D):").trim().toUpperCase();
const f3 = Number(prompt("3º Trimestre - Frequência (0 a 100):"));

const mediaFrequencia = (f1 + f2 + f3) / 3;
const mediaConceito = ["A", "B", "C"];

if (mediaConceito.includes(c3) && mediaFrequencia >= 75) {
  console.log(`Aprovado(a) em LAEC! Conceito final: ${c3} | Média de Frequência: ${mediaFrequencia.toFixed(1)}%`);
} else {
  console.log(`Reprovado(a) em LAEC. Conceito final: ${c3} | Média de Frequência: ${mediaFrequencia.toFixed(1)}%`);
}