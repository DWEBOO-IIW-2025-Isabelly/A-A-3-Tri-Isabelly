const horas = Number(prompt("Digite o valor em horas:"));
const minutos = horas * 60;
const segundos = horas * 3600;

console.log(`${horas} hora(s) equivalem a ${minutos} minutos ou ${segundos} segundos.`);