// Só nas páginas de mostra. Na que junta tudo (pedido/ver): o que o dono confirmou na folha aparece na hora para o cliente e para a loja, só neste aparelho.
try {
  const L = LOJA_P, site = location.search.startsWith('?ver=site'), v = site ? null : JSON.parse(localStorage.getItem('previa:' + L.id));
  if (site) { L.id = 'vitrine'; const m = JSON.parse(localStorage.getItem('sauva-visita')); if (m) { L.nome = m.nome || ' '; if (m.logo) L.logo = m.logo; L.marca = { cor: m.cor, destaque: m.destaque, modelo: m.modelo, trans: true }; } } // vitrine do site: a marca do visitante, com pedidos à parte
  if (v) {
    if (v.loja) { const { modelo, frete, ...x } = v.loja; Object.assign(L, x); L.marca = { ...L.marca, modelo }; L.frete = { ...L.frete, longe: undefined, gratis: undefined, ...frete }; }
    for (const c of L.cardapio) c[1] = c[1].filter(i => !v.itens[i.id]?.fora).map(i => { const x = v.itens[i.id]; return x ? { ...i, n: x.n, d: x.d, a: x.a, al: !!x.al, p: typeof i.p === 'number' ? x.p[0] : Object.fromEntries(Object.keys(i.p).map((k, n) => [k, x.p[n]])) } : i; });
    L.cardapio = L.cardapio.filter(c => c[1].length);
  }
  if (!site) { const a = JSON.parse(localStorage.getItem('mudas:' + L.id) || 'null'); if (a) Ajudante.aplica(L, a.mudas); } // o que o ajudante mudou e o dono confirmou
} catch {}
