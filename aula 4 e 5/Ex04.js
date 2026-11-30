// não consegui

const n = Number(process.argv[2]);

function passosAteUm(n) {
  let contador = 0;
  while (n > 1) {
    if (n % 2 !== 0) {
      n = n * 3 + 1;
    }
    if (n % 2 === 0) {
      n = n / 2;
    }

    console.log(n);
    n--;
    ++contador;
  }
  console.log("contador:", contador);
}

passosAteUm(n);
