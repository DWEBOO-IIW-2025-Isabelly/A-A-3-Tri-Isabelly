const frase = prompt("Digite uma frase:");
const vogaisLista = "aeiouáàãâéêíóôõú";
let vogais = "";
let consoantes = "";

for (const char of frase.toLowerCase()) {
  if (/[a-záàãâéêíóôõúç]/.test(char)) {
    if (vogaisLista.includes(char)) {
      vogais += char + " ";
    } else {
      consoantes += char + " ";
    }
  }
}

console.log("Vogais:", vogais.trim());
console.log("Consoantes:", consoantes.trim());