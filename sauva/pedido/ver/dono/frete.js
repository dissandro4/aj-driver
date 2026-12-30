// Frete em curva: o mínimo vale até f.ate milhas; daí, cada vez que a distância dobra, soma f.dobra. O perto cobre o longe. Pence, de 10p em 10p.
const Frete = {
  preco: (f, mi) => mi > f.max ? null : f.base + Math.round(f.dobra * Math.max(0, Math.log2(mi / f.ate)) / 10) * 10,
  // lista = 5 letras por código postal: o fim do código e as milhas × 10 em base 36 (lojas/ceps.js). null = código que não existe
  milhas(lista, fim) { for (let i = 0; i < lista.length; i += 5) if (lista.startsWith(fim, i)) return parseInt(lista.slice(i + 3, i + 5), 36) / 10; return null; },
  passos: f => [...new Set([f.ate, 2, 3, 5, f.max])].filter(x => x >= f.ate && x <= f.max).sort((a, b) => a - b)
};
if (typeof module !== 'undefined') module.exports = Frete;
