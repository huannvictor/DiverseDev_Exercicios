function valorDoFrete(estado, total) {
  const estados = [
    "AC",
    "AL",
    "AP",
    "AM",
    "BA",
    "CE",
    "DF",
    "ES",
    "GO",
    "MA",
    "MT",
    "MS",
    "MG",
    "PA",
    "PB",
    "PR",
    "PE",
    "PI",
    "RJ",
    "RN",
    "RS",
    "RO",
    "RR",
    "SC",
    "SP",
    "SE",
    "TO",
  ];

  const siglaValida = estados.includes(estado);
  if (!siglaValida) {
    return `Sigla inválida, ou digitada em minúsculo: ${estado}`;
  }

  let frete;
  switch (estado) {
    case "SP":
      frete = 10;
      break;

    case "RJ":
      frete = 15;
      break;

    case "MG":
      frete = 15;
      break;

    default:
      frete = 25;
      break;
  }

  if (total >= 200) {
    frete = frete - frete;
    return `Para compras a partir de R$200,00 seu frete tem 100% de desconto, novo frete: R$${frete.toFixed(2)}\nTotal da compra: R$${(total + frete).toFixed(2)}`;
  } else if (total >= 100) {
    frete = frete * 0.5;
    return `Para compras a partir de R$100,00 seu frete tem 50% de desconto, novo frete: R$${frete.toFixed(2)}\nTotal da compra: R$${(total + frete).toFixed(2)}`;
  } else {
    return `Valor do frete: R$${frete.toFixed(2)}\nTotal da compra: R$${(total + frete).toFixed(2)}`;
  }
}
