const cardapio = [
  { codigo: 30, nome: "Mocha", preco: 14 },
  { codigo: 12, nome: "Espresso", preco: 6 },
  { codigo: 45, nome: "Cappuccino", preco: 12 },
  { codigo: 27, nome: "Latte", preco: 12 },
];

function buscarProduto(cardapio, codigo) {
  for (let i = 0; i < cardapio.length; i++) {
    if (codigo === cardapio[i].codigo) return cardapio[i];
  }
  return undefined;
}

console.log(buscarProduto(cardapio, 45));
console.log(buscarProduto(cardapio, 99));
