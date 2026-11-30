/** RESPOSTA
 * A função não retorna nada da função em si, pois não há um `return` ou `console.log() no escopo da função`.
 * O valor a ser impresso é o da variável `total` instanciada no início do script, já que a variável `total` que foi instanciada dentro da função está dentro do escopo da função sem estar em nenhuma saída.
 */

let total = 0;

function somarItem(preco) {
  return (total += preco);
}

somarItem(10);
somarItem(5);
console.log(total);
