const cardapio = [
  { codigo: 30, nome: "Mocha", preco: 14 },
  { codigo: 12, nome: "Espresso", preco: 6 },
  { codigo: 45, nome: "Cappuccino", preco: 12 },
  { codigo: 27, nome: "Latte", preco: 12 },
];

const cardapioOrdenado = [...cardapio]
  .sort((a, b) => {
    if (a.preco !== b.preco) return a.preco - b.preco;
    return a.nome.localeCompare(b.nome);
  })
  .map((item) => item.nome);

console.log(cardapioOrdenado);
