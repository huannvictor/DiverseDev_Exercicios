const email = process.argv[2];

function mascararEmail(email) {
  const username = email.split("@");
  const primeiraLetra = username[0].at(0);
  const ultimaLetra = username[0].at(-1);
  const mascara = "*";
  const emailMascarado = email.replace(
    username[0],
    `${primeiraLetra}${mascara.repeat(username[0].length - 2)}${ultimaLetra}`,
  );

  return emailMascarado;
}

console.log(mascararEmail(email));
