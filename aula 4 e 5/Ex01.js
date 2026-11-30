function classificarNota(nota) {
  if (nota > 10 || nota < 0) {
    return "Nota inválida";
  }

  if (nota >= 7) {
    return "Aprovado";
  }

  if (nota >= 5) {
    return "Recuperação";
  }

  if (nota < 5) {
    return "Reprovado";
  }
}
