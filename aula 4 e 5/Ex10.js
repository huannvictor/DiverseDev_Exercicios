const dia = Number(process.argv[2]);
const mes = Number(process.argv[3]);
const ano = Number(process.argv[4]);

function ehBissexto(ano) {
  if ((ano % 4 === 0 && ano % 100 !== 0) || ano % 400 === 0) {
    return true;
  }
  return false;
}

console.log("bissexto", ehBissexto(ano));

function diasNoMes(mes, ano) {
  const dias30 = [4, 6, 9, 11];
  const dias31 = [1, 3, 5, 7, 8, 10, 12];
  const dias29 = ehBissexto(ano) && 2;
  const dias28 = !ehBissexto(ano) && 2;

  if (dias30.includes(mes)) return 30;
  if (dias31.includes(mes)) return 31;
  if (mes === dias29) return 29;
  if (mes === dias28) return 28;

  return false;
}

console.log("dias no mes", diasNoMes(mes, ano));

function dataValida(dia, mes, ano) {
  if (dia < 1 || dia > diasNoMes(mes, ano)) return false; // verifica se o dia é válido (entre 1 e 31)
  if (!diasNoMes(mes, ano)) return false; // verifica se o mês é válido (entre 1 e 12)
  if (diasNoMes(mes, ano) !== 29 && !ehBissexto(ano)) return false; // verifica se é bissexto e tem 29 dias em fevereiro

  return true;
}

console.log("data valida", dataValida(dia, mes, ano));
