// Só na página que junta tudo (pedido/ver): o que o dono confirmou na folha aparece na hora para o cliente e para a loja, só neste aparelho.
try {
  const L = LOJA_P, v = JSON.parse(localStorage.getItem('previa:' + L.id));
  if (v) {
    if (v.loja) { const { modelo, frete, ...x } = v.loja; Object.assign(L, x); L.marca = { ...L.marca, modelo }; L.frete = { ...L.frete, longe: undefined, gratis: undefined, ...frete }; }
    for (const c of L.cardapio) c[1] = c[1].filter(i => !v.itens[i.id]?.fora).map(i => { const x = v.itens[i.id]; return x ? { ...i, n: x.n, d: x.d, a: x.a, al: !!x.al, p: typeof i.p === 'number' ? x.p[0] : Object.fromEntries(Object.keys(i.p).map((k, n) => [k, x.p[n]])) } : i; });
    L.cardapio = L.cardapio.filter(c => c[1].length);
  }
} catch {}
