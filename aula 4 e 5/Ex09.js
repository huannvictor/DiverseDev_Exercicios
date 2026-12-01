for (let i = 3; i >= 1; i--) {
  let linha = "****";

  for (let j = 3; j >= i; j--) {
    linha = linha.slice(0, -1);
  }

  console.log(linha);
}
