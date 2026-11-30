const cafes = ["Mocha", "Espresso", "Cappuccino", "Latte"];

function posicaoDe(lista, alvo) {
  for (let i = 0; i < lista.length; i++) {
    if (lista[i] === alvo) return i;
  }
  return -1;
}

console.log(posicaoDe(cafes, "Mocha"));
console.log(posicaoDe(cafes, "Cappuccino"));
console.log(posicaoDe(cafes, "Chá"));
