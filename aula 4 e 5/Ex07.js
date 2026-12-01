const nomeCompleto = process.argv[2];

function iniciais(nomeCompleto) {
  const nomeSeparado = nomeCompleto.split(" ");
  let iniciais = "";
  nomeSeparado.forEach((palavra) => {
    iniciais += palavra[0];
  });
  return iniciais.toLocaleUpperCase();
}

console.log(iniciais(nomeCompleto));
