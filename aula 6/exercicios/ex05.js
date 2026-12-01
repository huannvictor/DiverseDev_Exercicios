const precos = [10, 9, 1, 100];

const precosCrescente = [...precos].sort((a, b) => a - b);
const precosDecrescente = [...precos].sort((a, b) => b - a);

console.log({ precos, precosCrescente, precosDecrescente });
