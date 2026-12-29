// Página de pedidos: cardápio, cesta e envio. Sem servidor: o pedido vai no link do WhatsApp da loja, depois do #, que não chega a servidor nenhum.
{
const $ = s => document.querySelector(s), esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]), L = LOJA_P, m = $('#m'), bar = $('#bar');
const le = k => { try { return localStorage.getItem(k); } catch { return null; } }, poe = (k, v) => { try { localStorage.setItem(k, v); } catch {} };
let lg = [le('ped-lingua'), ...(navigator.languages || [])].map(x => String(x || '').slice(0, 2).toLowerCase()).find(x => P_LINGUAS[x]) || 'en', cesta = {}, modo = 'casa', d = {};
const T = k => P_LINGUAS[lg].t[k], libra = v => '\u2066£' + (v / 100).toFixed(2) + '\u2069', cont = a => a ? `<small>${T('cont')}: ${a.split(' ').map(x => P_LINGUAS[lg].g[ALERGENOS.indexOf(x)]).join(', ')}</small>` : '';
const itens = Object.fromEntries(L.cardapio.flatMap(c => c[1]).flatMap(i => typeof i.p === 'number' ? [[i.id, { n: i.n, p: i.p, al: i.al }]] : Object.entries(i.p).map(([t, p], n) => [i.id + '.' + n, { n: i.n + ', ' + t, p, al: i.al }])));
const soma = c => Object.entries(c).reduce((s, [k, q]) => s + itens[k].p * q, 0), quantos = c => Object.values(c).reduce((a, b) => a + b, 0);
const topo = `<div class="r"><div class="r">${L.logo ? `<img class="k" src="${esc(L.logo)}" alt="">` : `<span class="k" aria-hidden="true">${esc((L.nome.match(/\p{Lu}|\p{N}/gu) || [L.nome[0]]).slice(0, 2).join(''))}</span>`}<div><h1>${esc(L.nome)}</h1><p class="s" dir="ltr">${esc(L.morada)}</p></div></div><button data-a="li" aria-label="Language" aria-expanded="false"></button></div><div id="li" hidden></div>`;
const barra = (h, a) => { bar.hidden = !h; bar.innerHTML = h ? `<button class="p w" data-a="${a}">${h}</button>` : ''; };
const lista = () => linhas(cesta).map(l => `<div class="r" style="margin:6px 0"><span dir="ltr">${l.q} × ${esc(l.n)}</span><span class="r"><b>${libra(l.p)}</b><button type="button" class="q" data-a="menos" data-k="${l.k}" aria-label="${T('tira')}">−</button></span></div>`).join('');
const conta = () => { const n = quantos(cesta), e = $('#ce'); if (e) e.innerHTML = `<div class="g"><b style="font-size:20px">${T('ped')}</b>${n ? lista() + `<button class="p w" data-a="cesta"><span>${T('ver')}</span><span style="margin-inline-start:auto">${libra(soma(cesta))}</span></button>` : `<p class="s">${T('vazio')}</p>`}</div>`; barra(n ? `<span class="n">${n}</span><span>${T('ver')}</span><span>${libra(soma(cesta))}</span>` : '', 'cesta'); };
const cabeca = () => { document.documentElement.lang = lg; document.documentElement.dir = lg === 'ar' || lg === 'ur' ? 'rtl' : 'ltr'; m.innerHTML = topo; $('[data-a=li]').textContent = lg.toUpperCase(); };
const botoes = i => { const v = typeof i.p === 'number' ? [[i.id, T('adi'), i.p]] : Object.entries(i.p).map(([t, p], n) => [i.id + '.' + n, t, p]); return v.map(([k, t, p]) => `<button data-a="mais" data-k="${k}"${cesta[k] ? ' class="p"' : ''}><span>${esc(t)}</span><span>${cesta[k] ? `<span class="n">${cesta[k]}</span> ` : ''}${libra(p)}</span></button>`).join(''); };
let tela = 'menu';
function menu() {
  tela = 'menu'; document.body.className = 'me'; cabeca(); m.insertAdjacentHTML('beforeend', `<nav>${L.cardapio.map((c, i) => `<a class="b" href="#c${i}">${esc(c[0])}</a>`).join('')}</nav><div class="mn"><div>${L.cardapio.map((c, i) => `<h2 id="c${i}" dir="ltr">${esc(c[0])}</h2><div class="ct">${c[1].map(x => `<div class="g"><div dir="ltr"><b style="font-size:19px">${esc(x.n)}</b><p class="s">${esc(x.d)}</p></div>${cont(x.a)}<div class="op" dir="ltr" data-i="${x.id}">${botoes(x)}</div></div>`).join('')}</div>`).join('')}</div><aside id="ce" aria-live="polite"></aside></div><footer><img src="icone.svg" alt="">Sauva</footer>`); conta();
}
const linhas = c => Object.entries(c).map(([k, q]) => ({ k, q, n: itens[k].n, p: itens[k].p * q, ...(itens[k].al ? { al: 1 } : {}) })), taxa = () => modo === 'casa' ? L.entrega : 0;
const campo = (k, extra = '') => `<label class="f">${T(k)}<input id="${k}" name="${k}" value="${esc(d[k])}" ${extra}></label>`;
function fechar() {
  if (!quantos(cesta)) { menu(); return; } tela = 'cesta'; document.body.className = ''; cabeca();
  m.insertAdjacentHTML('beforeend', `<form id="f" novalidate><div class="r" style="margin-top:20px"><h2 style="margin:0">${T('ped')}</h2><button type="button" class="t" data-a="menu">${T('vol')}</button></div>
  <div class="g">${lista()}${taxa() ? `<div class="r s"><span>${T('taxa')}</span><span>${libra(taxa())}</span></div>` : ''}<div class="r" style="margin-top:8px;font-size:22px"><b>${T('total')}</b><b>${libra(soma(cesta) + taxa())}</b></div></div>
  <div class="se">${[['casa', 'ent'], ['loja', 'bus']].map(x => `<label><input type="radio" name="modo" value="${x[0]}" ${modo === x[0] ? 'checked' : ''}><span>${T(x[1])}</span></label>`).join('')}</div>
  ${campo('nome', 'autocomplete="given-name"')}${campo('tel', 'type="tel" autocomplete="tel" inputmode="tel" dir="ltr"')}${modo === 'casa' ? campo('end', 'autocomplete="street-address"') + campo('cep', 'autocomplete="postal-code" autocapitalize="characters" dir="ltr"') : ''}
  <fieldset><legend>${T('ale')}</legend><div class="se">${['nao', 'sim'].map(x => `<label><input type="radio" name="al" value="${x}" ${d.al === x ? 'checked' : ''}><span>${T(x)}</span></label>`).join('')}</div></fieldset>${d.al === 'sim' ? campo('qual') + `<p class="s">${T('avisa')}</p>` : ''}
  ${campo('nota')}<p class="er" id="er" role="alert"></p><p class="s">${T(modo === 'casa' ? 'porta' : 'loja')}</p>${L.whats ? `<p class="s"><b>${T('vale')}</b></p>` : ''}</form>`); barra(`<span></span><span>${T('env')}</span><span>${libra(soma(cesta) + taxa())}</span>`, 'env');
}
const CEP = /^([A-Z]{1,2}\d[A-Z\d]?)\s*(\d[A-Z]{2})$/i, limpa = s => String(s || '').replace(/[|\s]+/g, ' ').trim();
const guarda = () => document.querySelectorAll('#f input').forEach(e => { if (e.type !== 'radio') d[e.id] = e.value; else if (e.checked && e.name === 'al') d.al = e.value; else if (e.checked) modo = e.value; });
function enviar() {
  guarda(); const falta = ['nome', 'tel', ...(modo === 'casa' ? ['end', 'cep'] : []), ...(d.al === 'sim' ? ['qual'] : [])].find(k => !limpa(d[k]) || k === 'tel' && d.tel.replace(/\D/g, '').length < 10), mal = (k, t) => { $('#er').textContent = t; const e = $(k); e.focus(); e.scrollIntoView({ block: 'center' }); };
  if (falta) return mal('#' + falta, T(falta).replace(/\s*[?؟]$/, '') + ': ' + T('falta')); const c = CEP.exec(limpa(d.cep)); if (modo === 'casa' && !c) return mal('#cep', T('cepr')); if (!d.al) return mal('[name=al]', T('ale'));
  const h = new Date(), o = { n: String(h.getHours()).padStart(2, '0') + String(h.getMinutes()).padStart(2, '0'), c: cesta, m: modo, w: limpa(d.nome), t: limpa(d.tel), e: modo === 'casa' ? `${limpa(d.end)}, ${L.cidade}, ${(c[1] + ' ' + c[2]).toUpperCase()}` : '', a: d.al === 'sim' ? limpa(d.qual) : '', x: limpa(d.nota), z: soma(cesta) + taxa() }; // z só serve para a loja ver se o cardápio mudou
  const igual = JSON.stringify({ ...o, n: 0 }); if (ult && igual === JSON.stringify({ ...ult, n: 0 })) o.n = ult.n; ult = o;
  if (!L.whats) return papel(o);
  const link = location.href.split('#')[0] + '#t=' + cod(o), z = t(o); location.href = `https://wa.me/${L.whats}?text=${encodeURIComponent([`ORDER ${o.n} - ${o.m === 'casa' ? 'DELIVERY' : 'COLLECTION'}`, ...linhas(o.c).map(l => `${l.q} x ${l.n}`), `TOTAL £${(z / 100).toFixed(2)}`, o.a ? 'ALLERGY: ' + o.a : 'No allergy', o.w + ' ' + o.t, o.e, o.x, 'Ticket: ' + link].filter(Boolean).join('\n'))}`;
}
const cod = o => btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(o)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''), dec = s => JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0))));
const validos = c => Object.fromEntries(Object.entries(c || {}).filter(([k, q]) => Object.hasOwn(itens, k) && q >= 1 && q < 100).map(([k, q]) => [k, Math.floor(q)]));
const t = o => soma(o.c) + (o.m === 'casa' ? L.entrega : 0);
// O papel da loja, sempre em inglês. O preço é refeito pelo cardápio; o código leva só o que o entregador precisa.
async function papel(o, daLoja, foto) { // foto: linhas e total guardados pela loja no aceite, que não mudam com o cardápio
  tela = 'papel'; ult = o; o.c = validos(o.c); const ls = foto ? foto.l : linhas(o.c), total = foto ? foto.z : t(o); if (daLoja) m.innerHTML = ''; else cabeca(); barra('');
  if (!window.qrcode) await new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'qr.js'; s.onload = ok; s.onerror = no; document.head.append(s); });
  // Código completo (wiki/recibo-qr.md). A forma de pagar fica vazia: aqui o cliente paga na porta e não disse como. Com alergia, o recado fica só no papel, para ela não ir no código.
  const al = ls.some(l => l.al), extra = [al ? 'a' : '', o.a ? '' : limpa(o.x).slice(0, 120)]; let q = ''; if (o.m === 'casa') { qrcode.stringToBytes = s => [...new TextEncoder().encode(s)]; const c = qrcode(0, 'M'); c.addData(['sauva1', o.n, o.e, o.t, total, ...(extra.join('') ? ['', ...extra] : [])].map(limpa).join('|')); c.make(); q = c.createSvgTag({ scalable: true, margin: 3 }); }
  m.insertAdjacentHTML('beforeend', `${daLoja ? '' : `<div class="g np"><b>${T('teste')}</b><p class="s">${T('rec')}.</p></div>`}<div class="et" dir="ltr" lang="en"><b>${esc(L.nome)}</b><br>${o.m === 'casa' ? 'DELIVERY' : 'COLLECTION'} ${esc(o.n)}<hr>${ls.map(l => `${l.q} x ${esc(l.n)}`).join('<br>')}<hr>TOTAL £${(total / 100).toFixed(2)}${o.a ? `<div class="al">ALLERGY: ${esc(o.a)}<br>CALL BEFORE COOKING</div>` : '<br>No allergy'}${al ? '<div class="al">ALCOHOL: CHECK AGE</div>' : ''}<hr>${esc(o.w)}<br>${esc(o.t)}${o.e ? '<br>' + esc(o.e).replace(/, /g, '<br>') : ''}${o.x ? '<hr>' + esc(o.x) : ''}${q}</div>
  ${daLoja ? '<button class="p w np" data-a="imp">Print</button>' : `${q ? `<p class="s" style="text-align:center;margin-top:16px">${T('expl')}</p>` : ''}<a class="b w" href="#t=${cod(o)}">${T('verl')}</a><button class="w" data-a="novo">${T('novo')}</button>`}`); if (!daLoja) scrollTo(0, 0);
}
let ult = null; const telas = { menu, cesta: fechar, papel: () => papel(ult) };
const A = {
  mais(b) { const k = b.dataset.k, op = b.parentNode; cesta[k] = Math.min(99, (cesta[k] || 0) + 1); op.innerHTML = botoes(L.cardapio.flatMap(c => c[1]).find(i => i.id === op.dataset.i)); op.querySelector(`[data-k="${k}"]`).focus({ preventScroll: true }); conta(); },
  menos(b) { const k = b.dataset.k; if (!--cesta[k]) delete cesta[k]; if (tela === 'menu') { const y = scrollY; menu(); scrollTo({ top: y, behavior: 'instant' }); } else { guarda(); fechar(); } }, cesta() { fechar(); scrollTo(0, 0); }, menu() { guarda(); menu(); scrollTo(0, 0); }, env: enviar, novo() { cesta = {}; d = {}; menu(); scrollTo(0, 0); }, imp() { print(); },
  li(b) { const e = $('#li'); e.hidden = !e.hidden; b.setAttribute('aria-expanded', !e.hidden); e.innerHTML = Object.entries(P_LINGUAS).map(([k, v]) => `<button data-a="lg" data-k="${k}" lang="${k}" dir="ltr"><b>${k.toUpperCase()}</b><span>${v.nome}</span></button>`).join(''); }, lg(b) { guarda(); lg = b.dataset.k; poe('ped-lingua', lg); telas[tela](); }
};
document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b) A[b.dataset.a](b); }); document.addEventListener('submit', e => { e.preventDefault(); enviar(); });
document.addEventListener('change', e => { if (e.target.type === 'radio') { const n = e.target.name; guarda(); fechar(); document.querySelector(`[name=${n}]:checked`).focus({ preventScroll: true }); } });
document.title = L.nome; Tema.aplicar(L.marca); document.querySelector('meta[name=referrer]').insertAdjacentHTML('afterend', `<meta name="theme-color" content="${L.barra}">`);
// Lado da loja (#t= um pedido, #dia o fecho): só aí o aparelho baixa balcao.js. O cliente nunca baixa.
const doLink = () => { try { const v = location.hash.startsWith('#t=') && dec(location.hash.slice(3)); return v && typeof v === 'object' && !Array.isArray(v) ? { ...Object.fromEntries('nmwteax'.split('').map(k => [k, String(v[k] ?? '')])), c: v.c && typeof v.c === 'object' ? v.c : {}, z: +v.z || 0 } : null; } catch { return null; } };
const baixa = f => new Promise((ok, no) => { const s = document.createElement('script'); s.src = f; s.onload = ok; s.onerror = no; document.head.append(s); });
async function abre() {
  const h = location.hash, v = doLink(); if (!v && !/^#(dia|p=)/.test(h)) return menu();
  try { if (!window.Balcao) { await baixa('balcao-textos.js'); await baixa('balcao.js'); } await Balcao.abre({ L, A, m, esc, libra, linhas, validos, total: t, papel, cabeca, barra, telas, T, lingua: () => lg, tela: x => { tela = x; }, link: v }); } catch { if (v) papel(v, true); else menu(); }
}
addEventListener('hashchange', () => { if (/^#(t=|dia|p=)/.test(location.hash)) { abre(); scrollTo(0, 0); } else if (tela === 'balcao') menu(); }); abre();
}
