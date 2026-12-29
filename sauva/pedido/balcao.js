// Lado da loja: aceitar o pedido, guardar só neste aparelho e fechar o dia. Dinheiro em pence.
// Cada pedido tem a sua linha no armazenamento, então duas abas não apagam o trabalho uma da outra.
const Dia = (() => {
  const chave = s => { let a = 0xdeadbeef, b = 0x41c6ce57; for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677); } a = Math.imul(a ^ a >>> 16, 2246822507) ^ Math.imul(b ^ b >>> 13, 3266489909); b = Math.imul(b ^ b >>> 16, 2246822507) ^ Math.imul(a ^ a >>> 13, 3266489909); return (4294967296 * (2097151 & b) + (a >>> 0)).toString(36); };
  // O cliente nunca muda a conta: linhas e total são os que a loja viu ao aceitar.
  const resumo = ps => {
    const r = { n: 0, z: 0, din: 0, car: 0, pago: 0, esp: 0, sem: 0, casa: 0, loja: 0, nc: 0, nl: 0, taxa: 0, can: 0, itens: [] }, it = {};
    for (const p of ps) { if (p.x) { r.can++; continue; } r.n++; r.z += p.z; r.taxa += p.f; r[p.o.y === 'cash' ? 'din' : p.o.y === 'card' ? 'car' : p.o.y === 'link' ? p.pg ? 'pago' : 'esp' : 'sem'] += p.z; if (p.o.m === 'casa') { r.casa += p.z; r.nc++; } else { r.loja += p.z; r.nl++; } for (const l of p.l) { const i = it[l.n] ||= { n: l.n, q: 0, p: 0 }; i.q += l.q; i.p += l.p; } }
    r.itens = Object.values(it).sort((a, b) => b.q - a.q || (a.n < b.n ? -1 : 1)); return r;
  };
  const cel = v => { v = String(v ?? ''); if (/^\s*[=+\-@]/.test(v)) v = "'" + v; return '"' + v.replace(/"/g, '""') + '"'; }; // planilha não executa texto do cliente
  const csv = ps => '\ufeff' + [['number', 'accepted', 'status', 'type', 'payment', 'items', 'delivery', 'total', 'allergy', 'name', 'phone', 'address', 'note'], ...ps.map(p => [p.o.n, new Date(p.q).toISOString(), p.x ? 'cancelled' : 'accepted', p.o.m === 'casa' ? 'delivery' : 'collection', p.o.y === 'link' ? p.pg ? 'online paid' : 'online not paid' : p.o.y || '', p.l.map(l => l.q + ' x ' + l.n + (l.x ? ' + ' + l.x : '') + (l.nt ? ' * ' + l.nt : '')).join('; '), (p.f / 100).toFixed(2), (p.z / 100).toFixed(2), p.o.a, p.o.w, p.o.t, p.o.e, p.o.x])].map(l => l.map(cel).join(',')).join('\r\n');
  function caixa(ls, loja) {
    const pre = 'pedido:' + loja + ':', todos = t => { const r = []; for (let i = 0; i < ls.length; i++) { const k = ls.key(i); if (k.startsWith(pre + t)) try { r.push({ k: k.slice(pre.length + t.length), ...JSON.parse(ls.getItem(k)) }); } catch {} } return r; };
    const ler = (t, k) => { try { const v = JSON.parse(ls.getItem(pre + t + k)); return v && { k, ...v }; } catch { return null; } }, por = (t, k, v) => { const { k: _, ...x } = v; ls.setItem(pre + t + k, JSON.stringify(x)); };
    const c = {
      balcao: () => ls.getItem(pre + 'balcao') === '1', ligar: () => ls.setItem(pre + 'balcao', '1'), convite: x => x ? ls.setItem(pre + 'convite', x) : ls.getItem(pre + 'convite') || '',
      pedido: k => ler('p:', k), dias: () => todos('d:').sort((a, b) => b.k - a.k), diaDe: k => todos('d:').find(d => d.ps.includes(k)),
      abertos() { const f = new Set(todos('d:').flatMap(d => d.ps)); return todos('p:').filter(p => !f.has(p.k)).sort((a, b) => b.q - a.q); },
      doDia: d => d.ps.map(k => ler('p:', k)).filter(Boolean),
      aceitar(k, o, l, f, agora) { // lança erro se o aparelho não conseguir guardar: aí não está aceito
        const ja = c.pedido(k); if (ja) return ja; if (c.diaDe(k)) return null; const nums = new Set(c.abertos().map(p => p.o.n)); let n = o.n, i = 2; while (nums.has(n)) n = o.n + '-' + i++;
        const p = { o: { ...o, n }, l, f, z: l.reduce((s, x) => s + x.p, f), q: agora, x: 0 }; por('p:', k, p); if (!c.pedido(k)) throw Error('guardar'); return { k, ...p };
      },
      cancelar(k, x) { const p = c.pedido(k); if (p && !c.diaDe(k)) por('p:', k, { ...p, x: x ? 1 : 0 }); },
      pagar(k, x) { const p = c.pedido(k); if (p && !c.diaDe(k)) por('p:', k, { ...p, pg: x ? 1 : 0 }); },
      // Entregadores ligados a este aparelho, e a fila do que ainda não saiu para cada um. en = { d: entregador, e: estado, q: hora }
      entregadores: () => todos('e:').sort((a, b) => a.q - b.q), porEntregador: (k, v) => por('e:', k, v), tiraEntregador(k) { ls.removeItem(pre + 'e:' + k); for (const f of todos('f:' + k + ':')) ls.removeItem(pre + 'f:' + k + ':' + f.k); },
      fila: d => ({ ler: () => todos('f:' + d + ':').sort((a, b) => a.q - b.q).map(x => [x.k, x.o]), por: (id, o) => por('f:' + d + ':', id, { o, q: Date.now() }), tirar: id => ls.removeItem(pre + 'f:' + d + ':' + id) }),
      envio(k, d, e, q) { const p = c.pedido(k); if (!p) return false; const v = p.en, ord = ['mandado', 'recebi', 'saiu', 'entregue', 'ninguem']; if (e !== 'mandado') { if (!v || v.d !== d || ord.indexOf(e) <= ord.indexOf(v.e) && !(v.e === 'ninguem' && e === 'entregue')) return false; } por('p:', k, { ...p, en: { d, e, q } }); return true; }, // estado nunca anda para trás; quem não está com o pedido não muda nada
      porEnvio(k, en) { const p = c.pedido(k); if (p) por('p:', k, { ...p, en }); },
      semEnvio(k) { const p = c.pedido(k); if (p) { delete p.en; por('p:', k, p); } },
      fechar(agora) { const ps = c.abertos(); if (!ps.length) return null; const d = { ps: ps.map(p => p.k), i: Math.min(...ps.map(p => p.q)), r: resumo(ps) }; while (c.dia(agora)) agora++; por('d:', agora, d); return c.dia(agora); }, // uma gravação só: ou fechou tudo, ou nada
      dia: k => ler('d:', k), apagar(k) { for (const p of c.dia(k).ps) ls.removeItem(pre + 'p:' + p); }
    }; return c;
  }
  return { chave, resumo, csv, caixa };
})();
if (typeof module !== 'undefined') module.exports = Dia;
else window.Balcao = { abre(X) {
  const { L, A, m, esc, libra } = X, cx = Dia.caixa(localStorage, L.id || L.nome), B = k => B_LINGUAS[X.lingua()].t[k], T = X.T, bt = (k, a, c = 'w', d = '') => `<button class="${c}" data-a="${a}"${d}>${B(k)}</button>`;
  const hora = (q, dia) => new Date(q).toLocaleString((X.lingua() === 'en' ? 'en-GB' : X.lingua()) + '-u-nu-latn', dia ? { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' } : { hour: '2-digit', minute: '2-digit' });
  // ---- ligação direta com o entregador: só existe se a loja tiver carteiro
  const CT = L.carteiro, canais = new Map(); let ligando = null, estados = {};
  const canal = d => { if (!CT || canais.has(d.k)) return canais.get(d.k); const c = Ligacao.canal({ url: CT, seg: d.seg, lado: 'l', fila: cx.fila(d.k), aoEstado: e => { const v = estados[d.k]; estados[d.k] = e; if (!v || v.ligado !== e.ligado || v.outro !== e.outro) refaz(); }, aoReceber: o => { if (o?.tipo === 'estado' && ['recebi', 'saiu', 'entregue', 'ninguem'].includes(o.e) && cx.envio(String(o.k), d.k, o.e, Number(o.q) || Date.now())) refaz(); } }); canais.set(d.k, c); return c; };
  let espera; const refaz = () => { clearTimeout(espera); if (document.querySelector('#li')?.hidden === false) { espera = setTimeout(refaz, 800); return; } if (!pergunta && !document.activeElement?.matches('input') && document.body.className === 'lj') { const y = scrollY; mostra(); scrollTo({ top: y, behavior: 'instant' }); } };
  const manda = (k, d) => { const p = cx.pedido(k), rec = X.codigoDe(p.o, p.l, p.z, p.pg); cx.envio(k, d.k, 'mandado', Date.now()); canal(d).mandar(Ligacao.novo().slice(0, 22), { tipo: 'pedido', k, rec, q: Date.now() }); }, tirar = k => { const p = cx.pedido(k), d = p?.en && cx.entregadores().find(e => e.k === p.en.d); if (d) canal(d).mandar(Ligacao.novo().slice(0, 22), { tipo: 'cancela', k, q: Date.now() }); cx.semEnvio(k); };
  const situacao = p => { const d = cx.entregadores().find(e => e.k === p.en.d), velho = p.en.e === 'mandado' && Date.now() - p.en.q > 6e4; return `<p class="${velho ? 'er' : 's'} np" role="status" style="margin-top:12px"><bdi>${esc(d?.nome || '')}</bdi>: ${velho ? B('sx') : B({ mandado: 'sm', recebi: 'sr', saiu: 'ss', entregue: 'se', ninguem: 'sn' }[p.en.e])}${p.en.e === 'mandado' ? '' : ' ' + hora(p.en.q)}</p>`; };
  const envio = p => !CT || p.x || p.o.m !== 'casa' ? '' : (p.en ? situacao(p) : '') + (p.en && ['entregue'].includes(p.en.e) ? '' : cx.entregadores().filter(d => d.k !== p.en?.d).map(d => `<button class="w np" data-a="mandar" data-k="${d.k}">${B('man').replace('#', `<bdi style="margin:0 .3em">${esc(d.nome)}</bdi>`)}</button>`).join(''));
  const equipe = () => { if (!CT) return ''; const es = cx.entregadores(); return `<h2>${B('drv')}</h2>${es.map(d => `<div class="g"><div class="r"><b><bdi>${esc(d.nome)}</bdi></b><span class="s">${B(estados[d.k]?.outro ? 'lig' : 'des')}</span></div>${ligando === d.k ? `<p class="s">${B('drvq')}</p><div class="et" style="max-width:280px;padding:8px">${d.qr || ''}</div>` : ''}<div class="op"><button data-a="liga" data-k="${d.k}">${B(ligando === d.k ? 'fei' : 'ver')}</button><button data-a="desliga" data-k="${d.k}">${B('drvt')}</button></div></div>`).join('')}<label class="f">${B('drvn')}<input id="drv" maxlength="30" autocomplete="off"></label><p class="er" id="drer" role="alert"></p>${bt('drva', 'novodrv')}`; };
  let atual = null, dia = null, pergunta = '', erro = '';
  const $id = i => document.getElementById(i), ir = h => { history.replaceState(null, '', h); };
  // ---- um pedido
  async function pedido() {
    const { o, k } = atual, g = cx.pedido(k), fechado = cx.diaDe(k), ls = X.linhas(X.validos(o.c)), mudou = !g && (o.z !== X.total({ ...o, c: X.validos(o.c) }) || Object.keys(X.validos(o.c)).length !== Object.keys(o.c).length);
    await X.papel(g ? g.o : { ...o }, true, g); X.tela('balcao'); m.querySelector('button.np').remove(); const et = m.innerHTML; X.cabeca();
    let h = ''; if (!cx.balcao()) h = `<div class="g np"><b>${B('ativ')}</b><p class="s">${B('ativd')}</p>${bt('ativb', 'ativa', 'p w')}<p class="s" style="margin-top:14px">${B('cli')}</p></div>`;
    else if (!g && fechado) h = `<div class="g np"><b>${B('jaf')}</b></div>` + bt('dia', 'dia', 'w np');
    else if (!g) h = `${mudou ? `<p class="er np" role="alert">${B('dif')}</p>` : ''}${erro ? `<p class="er np" role="alert">${B('che')}</p>` : ''}${ls.length ? bt('ace', 'aceita', 'p w np') : ''}` + bt('dia', 'dia', 'w np');
    else h = `<div class="g np" role="status"><b>${B(g.x ? 'canc' : 'acei')}</b> <span class="s">${hora(g.q)}</span></div>${g.o.y === 'link' && !g.x ? (g.pg ? '' : `<p class="s np" style="margin-top:12px">${B('mpd')}</p>`) + (fechado ? '' : bt(g.pg ? 'mnp' : 'mpg', 'pagou', 'w np')) : ''}${envio(g)}${bt('imp', 'imp', 'p w np')}${bt('dia', 'dia', 'w np')}${fechado ? '' : bt(g.x ? 'volta' : 'can', 'cancela', 'w t np')}`;
    m.innerHTML = `<div class="np">${m.innerHTML}</div><div class="co"><section>${et}</section><section>${h}</section></div>`;
  }
  // ---- o dia aberto e os dias fechados
  const formas = r => [[T('cash'), r.din], [T('card'), r.car], [`${T('link')}: ${T('pPg')}`, r.pago], [`${T('link')}: ${T('pNp')}`, r.esp], [B('rec'), r.sem]].filter(x => x[1]);
  const quadro = r => `<p class="v">${libra(r.z)}</p><p class="s">${B('peds')}: ${r.n}${r.can ? ` · ${B('cans')}: ${r.can}` : ''}</p>
    ${formas(r).map(x => `<div class="r" style="margin-top:8px"><span>${x[0]}</span><b>${libra(x[1])}</b></div>`).join('')}${r.taxa ? `<div class="r s" style="margin-top:8px"><span>${B('incl')}</span><span>${libra(r.taxa)}</span></div>` : ''}`;
  const itens = r => r.itens.length ? `<h2>${B('ite')}</h2><div class="g">${r.itens.map(i => `<div class="r" style="margin:6px 0"><span dir="ltr">${i.q} × ${esc(i.n)}</span><span>${libra(i.p)}</span></div>`).join('')}</div>` : '';
  const lista = ps => ps.map(p => `<button class="w" style="justify-content:space-between" data-a="ped" data-k="${p.k}"><span dir="ltr">${esc(p.o.n)}</span><span class="s">${p.x ? B('canc') : p.en ? B({ mandado: 'sm1', recebi: 'sr1', saiu: 'ss', entregue: 'se', ninguem: 'sn' }[p.en.e]) : T(p.o.m === 'casa' ? 'ent' : 'bus')}</span><span>${libra(p.z)}</span></button>`).join('');
  function painel() {
    X.tela('balcao'); X.cabeca(); X.barra(''); const ps = cx.abertos(), ds = cx.dias(); let h = '';
    if (!cx.balcao()) h = `<div class="g"><b>${B('ativ')}</b><p class="s">${B('ativd')}</p>${bt('ativb', 'ativa', 'p w')}</div>`;
    else {
      const r = Dia.resumo(ps);
      h = `<div class="co"><section><h2>${B('dia')}</h2>${ps.length ? `<div class="g"><p class="s">${T('total')}</p>${quadro(r)}</div><p class="s" style="margin-top:12px">${B('nao')}</p>${pergunta === 'fecha' ? `<div class="g"><b>${B('fecp')}</b>${bt('fecs', 'fecha', 'p w')}${bt('ainda', 'nada')}</div>` : bt('fec', 'fechap', 'p w')}` : `<div class="g"><b>${B('vaz')}</b><p class="s">${B('vazd')}</p></div>`}</section><section>${ps.length ? `<h2>${B('peds')}</h2>` + lista(ps) + itens(r) : ''}
      ${ds.length ? `<h2>${B('ant')}</h2>${ds.map(d => `<button class="w" style="justify-content:space-between" data-a="verdia" data-k="${d.k}"><span>${hora(+d.k, 1)}</span><span>${libra(d.r.z)}</span></button>`).join('')}` : ''}${equipe()}</section></div>`;
    }
    m.insertAdjacentHTML('beforeend', h);
  }
  const texto = d => [L.nome, hora(d.i, 1) + ' – ' + hora(+d.k, 1), `${T('total')}: £${(d.r.z / 100).toFixed(2)}`, `${B('peds')}: ${d.r.n}`, ...formas(d.r).map(x => `${x[0]}: £${(x[1] / 100).toFixed(2)}`), `${B('incl')}: £${(d.r.taxa / 100).toFixed(2)}`, `${B('cans')}: ${d.r.can}`, '', ...d.r.itens.map(i => `${i.q} x ${i.n}: £${(i.p / 100).toFixed(2)}`)].join('\n');
  function umDia() {
    const d = cx.dia(dia); if (!d) return painel(); X.tela('balcao'); X.cabeca(); X.barra(''); const ps = cx.doDia(d), e = encodeURIComponent(texto(d));
    m.insertAdjacentHTML('beforeend', `<div class="co"><section><h2>${B('fecd')}</h2><p class="s">${hora(d.i, 1)} – ${hora(+d.k, 1)}</p><div class="g"><p class="s">${T('total')}</p>${quadro(d.r)}</div>
    <h2>${B('env')}</h2><p class="s">${B('semn')}</p><div class="op"><a class="b" style="flex:1" target="_blank" rel="noopener" href="https://wa.me/?text=${e}">WhatsApp</a><a class="b" style="flex:1" href="mailto:?subject=${encodeURIComponent(L.nome)}&body=${e.replace(/%0A/g, '%0D%0A')}">${B('mail')}</a></div>
    ${ps.length ? `<h2>${B('arq')}</h2><p class="s">${B('baix')}</p>${bt('bai', 'baixa')}${pergunta === 'apaga' ? `<div class="g"><b>${B('apap')}</b>${bt('apas', 'apaga', 'p w')}${bt('ainda', 'nada')}</div>` : bt('apa', 'apagap')}` : `<div class="g"><b>${B('apad')}</b></div>`}${bt('dia', 'dia')}</section><section>${itens(d.r)}${ps.length ? `<h2>${B('peds')}</h2>` + lista(ps) : ''}</section></div>`);
  }
  const mostra = () => atual ? pedido() : dia ? umDia() : painel(), topoTela = () => { mostra(); scrollTo(0, 0); };
  X.telas.balcao = mostra;
  Object.assign(A, {
    ativa() { try { cx.ligar(); navigator.storage?.persist?.(); } catch { erro = 1; } topoTela(); },
    aceita() { const o = atual.o, c = X.validos(o.c); erro = ''; try { cx.aceitar(atual.k, { ...o, c }, X.linhas(c), o.m === 'casa' ? L.entrega : 0, Date.now()); ir('#p=' + atual.k); } catch { erro = 1; } topoTela(); }, // o endereço do cliente sai da barra do navegador
    pagou() { cx.pagar(atual.k, !cx.pedido(atual.k).pg); const p = cx.pedido(atual.k), d = p.en && cx.entregadores().find(e => e.k === p.en.d), v = p.en; if (d) { manda(atual.k, d); cx.porEnvio(atual.k, v); } topoTela(); },
    mandar(b) { const p = cx.pedido(atual.k), d = cx.entregadores().find(e => e.k === b.dataset.k); if (p.en) tirar(atual.k); manda(atual.k, d); mostra(); },
    async novodrv() { const nome = $id('drv').value.trim(), seg = Ligacao.novo(); if (!nome) return void ($id('drer').textContent = B('drvn')); let s = 0; try { s = await Ligacao.abrir(CT, seg, cx.convite() || 'sem'); } catch {} if (s !== 201) return void ($id('drer').textContent = B('drve')); if (!window.qrcode) await X.baixa('qr.js'); const c = qrcode(0, 'M'); qrcode.stringToBytes = s => [...new TextEncoder().encode(s)]; c.addData(Ligacao.convite(CT, seg, L.nome)); c.make(); const k = Dia.chave(seg); cx.porEntregador(k, { nome, seg, q: Date.now(), qr: c.createSvgTag({ scalable: true, margin: 3 }) }); ligando = k; canal(cx.entregadores().find(e => e.k === k)); painel(); },
    liga(b) { ligando = ligando === b.dataset.k ? null : b.dataset.k; painel(); }, async desliga(b) { const k = b.dataset.k, d = cx.entregadores().find(e => e.k === k); try { await Ligacao.apagar(CT, d.seg); } catch { $id('drer').textContent = B('drve'); return; } canais.get(k)?.fim(); canais.delete(k); delete estados[k]; cx.tiraEntregador(k); painel(); },
    cancela() { if (cx.pedido(atual.k).en) tirar(atual.k); cx.cancelar(atual.k, !cx.pedido(atual.k).x); topoTela(); }, ped(b) { const p = cx.pedido(b.dataset.k); atual = { k: b.dataset.k, o: p.o }; ir('#p=' + b.dataset.k); topoTela(); },
    dia() { atual = dia = null; pergunta = erro = ''; ir('#dia'); topoTela(); }, verdia(b) { dia = b.dataset.k; pergunta = ''; topoTela(); },
    fechap() { pergunta = 'fecha'; mostra(); }, nada() { pergunta = ''; mostra(); }, apagap() { pergunta = 'apaga'; mostra(); },
    fecha() { pergunta = ''; try { dia = cx.fechar(Date.now())?.k || null; } catch { m.insertAdjacentHTML('beforeend', `<p class="er" role="alert">${B('chef')}</p>`); return; } topoTela(); },
    apaga() { cx.apagar(dia); pergunta = ''; topoTela(); },
    baixa() { const d = cx.dia(dia), a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([Dia.csv(cx.doDia(d))], { type: 'text/csv' })); a.download = 'orders-' + new Date(+d.k).toISOString().slice(0, 10) + '.csv'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 9e3); }
  });
  if (CT) { for (const d of cx.entregadores()) canal(d); clearInterval(window.tiqueLoja); window.tiqueLoja = setInterval(() => { if (atual && cx.pedido(atual.k)?.en?.e === 'mandado') refaz(); }, 15e3); }
  window.onstorage = () => { if (!atual && !dia && !pergunta) painel(); }; // pedido aceito noutra aba aparece aqui
  document.body.className = 'lj'; if (!document.getElementById('lj')) document.head.insertAdjacentHTML('beforeend', '<style id="lj">@media(min-width:820px){.lj main{max-width:1080px}.lj .co{display:grid;grid-template-columns:1fr 1fr;gap:0 32px;align-items:start}}@media print{.lj section+section{display:none}}</style>'); // no computador e no iPad, duas colunas
  if (location.hash.startsWith('#convite=')) { cx.convite(location.hash.slice(9)); ir('#dia'); } // chega num link só para a loja; nunca fica no cardápio, que é público
  const g = location.hash.startsWith('#p=') && cx.pedido(location.hash.slice(3)); atual = X.link ? { o: X.link, k: Dia.chave(JSON.stringify(X.link)) } : g ? { o: g.o, k: g.k } : null; return mostra();
} };
