function somaDosMultiplos(limite) {
  let multiplos = [];
  for (let i = 1; i < limite; i++) {
    if (i % 3 === 0 || i % 5 === 0) {
      multiplos.push(i);
    }
  }

  const soma = multiplos.reduce((soma, multiplos) => soma + multiplos, 0);

  return soma;
}
