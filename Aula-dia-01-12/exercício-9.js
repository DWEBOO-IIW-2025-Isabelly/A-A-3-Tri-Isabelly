const fibonacci = [1, 1];

for (let i = 2; i < 30; i++) {
  fibonacci.push(fibonacci[i - 1] + fibonacci[i - 2]);
}

console.log("30 primeiros termos de Fibonacci:", fibonacci.join(", "));