const valor = Number(process.argv[2]);
const escala = process.argv[3];

function converterTemperatura(valor, escala) {
  let valorConvertido;
  switch (escala) {
    case "C":
      valorConvertido = valor * (9 / 5) + 32;
      break;
    case "F":
      valorConvertido = (valor - 32) / (9 / 5);
      break;
    default:
      break;
  }

  return valorConvertido;
}

console.log(converterTemperatura(valor, escala) + 1);
