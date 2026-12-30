// Página de Pedidos: a marca do visitante veste o produto de verdade, no telefone, no iPad e no computador; sete passos ao vivo; a tabela de entrega do dono. Tudo com loja inventada e só neste aparelho.
{
const U = '../pedido/?ver=site', esc = v => String(v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]), cod = o => btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(o)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const M = { nome: '', logo: '', modelo: 'claro', pal: '', cor: '#1d7985', destaque: '#e2f3f0' }; // começa como a loja de exemplo
const nome = () => M.nome || (M.logo ? '' : 'Harbour & Co'), logo = () => M.logo || '../pedido/logo.svg';
// pedidos inventados, para o dia não aparecer vazio
const L1 = [{ k: 'k1.1+m1', q: 1, n: 'Lamb kebab, Large', p: 900, x: 'Garlic mayo' }], P1 = { n: '1924', c: { 'k1.1+m1': 1 }, m: 'casa', w: 'Ana', t: '07700 900123', e: '1 Example Road, Portland, DT5 1AA', a: '', x: '', y: 'cash', z: 1220 };
const semeia = () => { const d = Date.now(), pre = 'pedido:vitrine:', l = [['a', '1850', 'card', 'casa', [['Margherita, 12"', 1, 1050], ['Chips', 2, 600]], 250], ['b', '1902', 'cash', 'loja', [['Chicken kebab, Large', 2, 1800]], 0], ['c', '1911', 'link', 'casa', [['Falafel wrap', 1, 700], ['Chips', 1, 300]], 280]]; poe(pre + 'balcao', '1');
  l.forEach(([k, n, y, m, it, f], i) => poe(pre + 'p:' + k, JSON.stringify({ o: { n, c: {}, m, w: ['Ana', 'Leo', 'Mia'][i], t: '07700 900123', e: m === 'casa' ? '1 Example Road, Weymouth, DT4 0AB' : '', a: '', x: '', y }, l: it.map(([n, q, p]) => ({ k: n, q, n, p })), f, z: it.reduce((s, x) => s + x[2], f), q: d - (40 - i * 9) * 6e4, x: 0, pg: y === 'link' ? 1 : 0 }))); };
const veste = () => { poe('sauva-visita', JSON.stringify({ ...M, nome: nome() })); recarrega(); };
// endereço novo a cada vez, nunca reload(): no Safari, recarregar uma moldura que ainda está abrindo a deixa vazia para sempre
let nv = 0; const vitrine = () => { $('hf').src = U + '&v' + nv++; }; let espera; const recarrega = () => { clearTimeout(espera); espera = setTimeout(() => { vitrine(); aparelho(ap); if (visto) passo(ps); }, 250); };

// 1. logo, nome, estilo e cores
const marca = () => { $('est').setAttribute('aria-label', T('d.galH')); $('pal').setAttribute('aria-label', T('d.pal')); $('est').innerHTML = Object.keys(Tema.MODELOS).map(m => `<label><input class="v" type="radio" name="est" value="${m}" ${m === M.modelo ? 'checked' : ''}><span>${T('d.' + m)}</span></label>`).join('');
  $('pal').innerHTML = Object.entries({ ...(M.sua ? { Logo: M.sua } : {}), ...Tema.PALETAS }).map(([n, [a, b]]) => `<label title="${n}"><input class="v" type="radio" name="pal" value="${n}" aria-label="${n}" ${n === M.pal ? 'checked' : ''}><span style="--a:${a};--b:${b}"></span></label>`).join(''); };
$('est').onchange = e => { M.modelo = e.target.value; veste(); }; $('pal').onchange = e => { M.pal = e.target.value; [M.cor, M.destaque] = M.pal === 'Logo' ? M.sua : Tema.PALETAS[M.pal]; veste(); }; $('nome').oninput = e => { M.nome = e.target.value.trim(); veste(); };
$('logo').onchange = async e => { const f = e.target.files[0]; e.target.value = ''; if (!f) return; const u = URL.createObjectURL(f);
  try { const i = new Image(); i.src = u; await i.decode(); const w = i.naturalWidth || 512, h = i.naturalHeight || 512, k = 320 / Math.max(w, h), c = document.createElement('canvas'), x = c.getContext('2d', { willReadFrequently: true }); c.width = c.height = 320; x.drawImage(i, (320 - w * k) / 2, (320 - h * k) / 2, w * k, h * k); const p = Tema.cores(c); M.logo = c.toDataURL('image/png'); M.cor = p[0] || '#3a3f47'; M.destaque = p[1] || M.cor; M.sua = [M.cor, M.destaque]; M.pal = 'Logo'; $('fo').innerHTML = `<span class="v">${esc(T('d.troca'))}</span><img src="${M.logo}" alt="">`; $('av').dataset.t = 'd.priv'; marca(); veste(); } catch { $('av').dataset.t = 'd.ruim'; } $('av').textContent = T($('av').dataset.t); URL.revokeObjectURL(u); };

// 2. a conversa, o iPad e o computador
const conversa = msg => `<div class="zap"><header><img src="${esc(logo())}" alt=""><bdi>${esc(nome())}</bdi></header><div>${msg}</div></div>`, convite = () => conversa(`<p>${esc(T('wa1'))}</p><button type="button" data-abre><i><img src="${esc(logo())}" alt=""></i><b><bdi>${esc(nome())}</bdi></b><small>1 Example Quay, Weymouth</small></button>`);
const tela = (c, w, h, u) => `<div class="dis ${c}"><div style="aspect-ratio:${w}/${h}"><iframe src="${u}" data-w="${w}" title="Sauva" style="width:${w}px;height:${h}px"></iframe></div></div>`;
const mede = new ResizeObserver(es => { for (const { target: t, contentRect: r } of es) { const f = t.querySelector('iframe'); if (f) f.style.transform = `scale(${r.width / f.dataset.w})`; } });
let ap = 0; function aparelho(n) { ap = n; [...$('dv').children].forEach((b, i) => b.setAttribute('aria-selected', i === n)); $('dvp').textContent = T('dp' + (n + 1)); const p = $('palco'); mede.disconnect();
  if (n === 0) { p.innerHTML = `<div class="fo"><div>${convite()}</div></div>`; p.querySelector('[data-abre]').onclick = () => { p.querySelector('.fo>div').innerHTML = `<iframe class="toca" src="${U}" title="Sauva"></iframe>`; }; }
  else { p.innerHTML = n === 1 ? tela('ipad', 1024, 768, U + '#dia') : tela('pc', 1280, 800, U + '#t=' + cod(P1)) + '<div class="pe"></div>'; mede.observe(p.querySelector('.dis>div')); } }
$('dv').onclick = e => { const b = e.target.closest('button'); if (b) aparelho(+b.dataset.d); };

// 3. sete passos: o produto de verdade, levado até cada momento. rolar e focar ficam dentro da moldura, para a página não pular.
let ps = 0, visto = false, vez = 0; const cena = $('cena'), dorme = t => new Promise(r => setTimeout(r, t));
async function abre(u) { cena.innerHTML = '<iframe tabindex="-1" title="Sauva" scrolling="no"></iframe>'; const f = cena.firstChild; await new Promise(r => { f.onload = r; f.src = u; }); const w = f.contentWindow, d = f.contentDocument; w.HTMLElement.prototype.focus = () => {}; w.Element.prototype.scrollIntoView = function () { w.scrollTo(0, this.getBoundingClientRect().top + w.scrollY - 260); };
  const q = async s => { for (let i = 0; i < 60; i++) { const e = d.querySelector(s); if (e) return e; await dorme(50); } throw Error(s); }; return { d, w, q, clica: async s => (await q(s)).click(), poe: async (s, v) => { const e = await q(s); e.value = v; e.dispatchEvent(new w.Event('input', { bubbles: true })); } }; }
const cesta = async () => { const j = await abre(U + '&c'); await j.clica('[data-k="k1.1"]'); await j.clica('#fo [data-a=fpor]'); await j.clica('#bar button'); for (const [k, v] of [['nome', 'Ana'], ['tel', '07700 900123'], ['end', '1 Example Road']]) await j.poe('#' + k, v); for (let i = 0; i < 60 && !j.w.CEPS; i++) await dorme(50); return j; };
const vaiA = async (j, s, y = 200) => { const e = await j.q(s); await dorme(60); j.w.scrollTo({ top: e.getBoundingClientRect().top + j.w.scrollY - y, behavior: 'instant' }); };
const CENAS = [
  async () => { const j = await abre(U + '&c'); await j.clica('[data-k="k1.1"]'); await j.clica('#fo [data-g=sauce] summary'); await j.clica('#fo [data-k=m1]'); },
  async () => { const j = await cesta(); await j.poe('#cep', 'DT5 1AA'); await j.clica('[name=al][value=sim]'); await j.clica('[data-a=als][data-k=milk]'); await j.clica('[name=pg][value=cash]'); await j.clica('#bar button'); await vaiA(j, '.grave', 300); },
  async () => { const j = await cesta(); await j.poe('#cep', 'DT5 1AA'); await vaiA(j, '#cep', 330); },
  async () => { const j = await cesta(); await j.poe('#cep', 'DT5 1AA'); await j.clica('[name=al][value=nao]'); await j.clica('[name=pg][value=card]'); await vaiA(j, '[name=pg]', 420); },
  async () => { cena.innerHTML = conversa(`<p>${esc(T('wa1'))}</p><p class="eu" dir="ltr">DELIVERY 1924\n1 x Lamb kebab, Large\n   + Garlic mayo\nTOTAL £12.20 - CASH\nNo allergy\nAna 07700 900123\n1 Example Road, Portland, DT5 1AA</p>`); },
  async () => { await abre(U + '&c#t=' + cod(P1)); },
  async () => { await abre(U + '&c#dia'); }
];
async function passo(n) { ps = n; if (!$('ps').children.length) return; const eu = ++vez; [...$('ps').querySelectorAll('button')].forEach((b, i) => b.toggleAttribute('aria-current', i === n)); $('ps').querySelectorAll('button')[n].setAttribute('aria-current', 'step'); $('pst').innerHTML = `<strong>${esc(T('f' + (n + 1)))}</strong><p>${esc(T('g' + (n + 1)))}</p>`; cena.dataset.pronto = ''; delete cena.dataset.erro; cena.style.opacity = .35; try { await CENAS[n](); } catch (e) { if (eu === vez) cena.dataset.erro = e.message; } if (eu === vez) { cena.style.opacity = 1; cena.dataset.pronto = n; } }
$('ps').onclick = e => { const b = e.target.closest('button'); if (b) passo([...$('ps').querySelectorAll('button')].indexOf(b)); };
new IntersectionObserver((es, o) => { if (es.some(e => e.isIntersecting)) { visto = true; o.disconnect(); passo(ps); } }, { rootMargin: '300px' }).observe($('fluxo'));

// 4. o dono mexe nos números; a conta é a mesma da página de pedidos (frete.js)
const F = [['entg', 200, 0, 600, 10], ['dobl', 50, 0, 200, 10], ['maxm', 7, 1, 15, 1], ['gram', 2500, 0, 6000, 500]], val = i => +$('q' + i).value;
const tabela = () => { const f = { base: val(0), ate: 1, dobra: val(1), max: val(2) }, g = val(3); F.forEach((x, i) => { $('w' + i).textContent = i === 2 ? val(2) + ' ' + T('p.mi') : i === 3 && !g ? '–' : libra(val(i)); }); $('tab').innerHTML = Frete.passos(f).map(m => `<div><bdi>${m} ${T('p.mi')}</bdi><bdi>${libra(Frete.preco(f, m))}</bdi></div>`).join('') + (g ? `<p>${T('p.grat').replace('%', libra(g))}</p>` : ''); };
const valores = () => { const a = F.map((x, i) => $('q' + i)?.value ?? x[1]), nomes = [T('c.entg') + ' (1 ' + T('p.mi') + ')', T('c.dobl'), T('c.maxm'), T('c.gram')]; $('vr').innerHTML = F.map(([, , mi, ma, st], i) => `<label for="q${i}"><span>${nomes[i]}</span><output id="w${i}"></output></label><input type="range" id="q${i}" min="${mi}" max="${ma}" step="${st}" value="${a[i]}">`).join(''); tabela(); }; $('vr').oninput = tabela;

// 5. os robôs, e a leitura de verdade da foto de um cardápio inventado (lojas/demo-lanterna/rascunho.js)
const calmo = matchMedia('(prefers-reduced-motion:reduce)').matches; document.querySelectorAll('.rv0').forEach(e => { e.innerHTML = Robos.svg(e.dataset.r); }); new IntersectionObserver(([e]) => $('robos').classList.toggle('mexe', e.isIntersecting && !calmo)).observe($('robos'));
const OI = ['Hello', 'Olá', 'Hola', 'Bonjour', 'Hallo', 'Ciao', 'Hoi', 'Cześć', 'Bună', 'Merhaba', 'مرحبًا', 'سلام']; let oi = 0; if (!calmo) setInterval(() => { if ($('robos').classList.contains('mexe')) $('oi').textContent = OI[oi = (oi + 1) % OI.length]; }, 1400);
// nome, preço, alérgenos escritos no menu, e onde está na foto: x, y, largura, altura em %
const LIDO = [['Garden Halloumi Wrap', '£8.05 · £10.39', '', 11, 19, 76, 5], ['Harbour Falafel Salad', '£5.62 · £7.93', 'crustaceans, eggs, milk', 11, 23, 76, 5], ['Velvet Chicken Stew', '£6.50 · ?', 0, 10.5, 35.2, 76, 6], ['Sweet Chicken Pie', '£4.85 <s>£5.49</s>', '', 10, 56.5, 79, 5.5], ['Velvet Mushroom Roll', '£6.00', 'celery, sesame, sulphites', 9, 74.8, 80, 5.5]];
const mira = n => { const [, , , x, y, w, h] = LIDO[n]; $('alvo').style.cssText = `left:${x}%;top:${y}%;width:${w}%;height:${h}%;opacity:1`; $('alvo').className = LIDO[n][2] === 0 ? 'duv' : ''; [...$('lido').querySelectorAll('button')].forEach((b, i) => b.setAttribute('aria-pressed', i === n)); };
const lido = () => { const n = [...$('lido').querySelectorAll('button')].findIndex(b => b.getAttribute('aria-pressed') === 'true'); $('lido').innerHTML = LIDO.map(([a, p, g]) => `<li><button type="button"><span><b>${a}</b>${g === 0 ? `<small class="duv" dir="auto">${esc(T('aiQ'))}</small>` : g ? `<small>${g}</small>` : ''}</span><span>${p}</span></button></li>`).join(''); mira(n < 0 ? 2 : n); };
$('lido').onclick = e => { const b = e.target.closest('button'); if (b) mira([...$('lido').querySelectorAll('button')].indexOf(b)); }; new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { $('ia').classList.add('le'); o.disconnect(); } }, { threshold: .35 }).observe($('ia'));

semeia(); poe('sauva-visita', JSON.stringify({ ...M, nome: nome() }));
ao.push(() => { marca(); valores(); lido(); $('ps').innerHTML = [1, 2, 3, 4, 5, 6, 7].map(n => `<li><button type="button"><b>${n}</b><span><strong>${esc(T('f' + n))}</strong><span>${esc(T('g' + n))}</span></span></button></li>`).join(''); aparelho(ap); if (visto) passo(ps); poe('ped-lingua', lg); vitrine(); });
}
