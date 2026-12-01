const salario = Number(prompt("Digite o salário do funcionário (R$):"));
const tempoDeServico = Number(prompt("Digite o tempo de serviço (em anos):"));

const percentual = tempoDeServico >= 6 ? 0.20 : 0.10;
const bonus = salario * percentual;

console.log(`Bônus recebido (${percentual * 100}%): R$ ${bonus.toFixed(2)}`); 