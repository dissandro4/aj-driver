// Quem está ao telefone digita o pedido; o recibo e o QR nascem enquanto digita. O papel traz sempre o texto, para conferir. Nada é enviado nem guardado.
{
const $ = s => document.querySelector(s), esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]), L = LOJA_P, m = $('#m');
const le = k => { try { return localStorage.getItem(k); } catch { return null; } }, poe = (k, v) => { try { localStorage.setItem(k, v); } catch {} };
let lg = [le('ped-lingua'), ...(navigator.languages || [])].map(x => String(x || '').slice(0, 2).toLowerCase()).find(x => R_LINGUAS[x]) || 'en', d;
const T = k => R_LINGUAS[lg].t[k], CEP = /^([A-Z]{1,2}\d[A-Z\d]?)\s*(\d[A-Z]{2})$/i, limpa = s => String(s || '').replace(/[|\s]+/g, ' ').trim();
const novo = () => { d = { no: '', tel: '', end: '', cid: L.cidade, cep: '', pag: 'cash', val: '', alc: false, nota: '' }; };
const pence = s => { const v = String(s).replace(/[£\s]/g, '').replace(',', '.'); return /^\d{1,4}(\.\d{1,2})?$/.test(v) && +v > 0 ? Math.round(+v * 100) : 0; };
const maus = () => { const n = d.tel.replace(/\D/g, '').length; return [!limpa(d.no) && 'no', (n < 10 || n > 13) && 'tel', !limpa(d.end) && 'end', !limpa(d.cid) && 'cid', !CEP.test(limpa(d.cep)) && 'cep', d.pag !== 'paid' && !pence(d.val) && 'val'].filter(Boolean); };
function papel() {
  const mal = maus(), c = CEP.exec(limpa(d.cep)), cep = c ? (c[1] + ' ' + c[2]).toUpperCase() : '', v = d.pag === 'paid' ? 0 : pence(d.val), nota = limpa(d.nota).slice(0, 120), num = limpa(d.no).slice(0, 12); let q = '';
  if (!mal.length) { qrcode.stringToBytes = s => [...new TextEncoder().encode(s)]; const k = qrcode(0, 'M'); k.addData(['sauva1', num, `${limpa(d.end)}, ${limpa(d.cid)}, ${cep}`, limpa(d.tel), v, d.pag, d.alc ? 'a' : '', nota].join('|')); k.make(); q = k.createSvgTag({ scalable: true, margin: 3 }); }
  $('#lado').innerHTML = `<div class="et" dir="ltr" lang="en"><b>${esc(L.nome)}</b><br>DELIVERY ${esc(num)}<hr>${esc(limpa(d.end)) || '…'}<br>${esc(limpa(d.cid))}<br>${esc(cep) || '…'}<br>${esc(limpa(d.tel)) || '…'}<div class="pg">${d.pag === 'paid' ? 'PAID' : `COLLECT £${(v / 100).toFixed(2)}<br>${d.pag === 'card' ? 'BY CARD' : 'IN CASH'}`}</div>${d.alc ? 'CONTAINS ALCOHOL: CHECK AGE<br>' : ''}${nota ? 'NOTE: ' + esc(nota) : ''}${q}</div><button class="p w np" data-a="imp">${T('imp')}</button><button class="w np" data-a="novo">${T('novo')}</button><p class="s np" style="text-align:center;margin-top:12px">${T('priv')}</p>`;
}
const campo = (k, x = '') => `<label class="f">${T(k)}<input id="${k}" value="${esc(d[k])}" autocomplete="off" ${x}></label>`;
function tela() {
  document.documentElement.lang = lg; document.documentElement.dir = lg === 'ar' || lg === 'ur' ? 'rtl' : 'ltr';
  m.innerHTML = `<div class="r np"><div class="r"><span class="k" aria-hidden="true">${esc(L.nome.match(/\b[A-Z]/g).slice(0, 2).join(''))}</span><h1>${T('tit')}</h1></div><button data-a="li" aria-label="Language" aria-expanded="false">${lg.toUpperCase()}</button></div><div id="li" hidden></div><p class="s np" style="margin-top:12px">${T('exp')}</p>
  <div id="duas"><form id="f" class="np" novalidate>${campo('no', 'maxlength="12" dir="ltr"')}${campo('tel', 'type="tel" inputmode="tel" dir="ltr"')}${campo('end', 'dir="auto"')}<div class="dois">${campo('cid', 'dir="auto"')}${campo('cep', 'autocapitalize="characters" dir="ltr"')}</div>
  <fieldset><legend>${T('pag')}</legend><div class="se tres">${[['cash', 'din'], ['card', 'car'], ['paid', 'pago']].map(x => `<label><input type="radio" name="pag" value="${x[0]}" ${d.pag === x[0] ? 'checked' : ''}><span>${T(x[1])}</span></label>`).join('')}</div></fieldset>
  <div id="vv" ${d.pag === 'paid' ? 'hidden' : ''}>${campo('val', 'inputmode="decimal" dir="ltr"')}</div><label class="lig"><input type="checkbox" id="alc" ${d.alc ? 'checked' : ''}>${T('alc')}</label>${campo('nota', 'maxlength="120" dir="auto"')}<p class="er" id="er" role="alert"></p></form><div id="lado"></div></div>`; papel();
}
const marca = k => { document.querySelectorAll('.mal').forEach(e => e.classList.remove('mal')); $('#er').textContent = ''; if (!k) return; const e = $('#' + k); e.classList.add('mal'); $('#er').textContent = T(k).replace(/, £$/, '').replace(/، £$/, '') + ': ' + T('conf'); e.focus(); e.scrollIntoView({ block: 'center' }); };
const A = {
  imp() { const k = maus()[0]; marca(k); if (!k) print(); }, novo() { novo(); tela(); scrollTo(0, 0); $('#no').focus(); },
  li(b) { const e = $('#li'); e.hidden = !e.hidden; b.setAttribute('aria-expanded', !e.hidden); e.innerHTML = Object.entries(R_LINGUAS).map(([k, v]) => `<button data-a="lg" data-k="${k}" lang="${k}" dir="ltr"><b>${k.toUpperCase()}</b><span>${v.nome}</span></button>`).join(''); }, lg(b) { lg = b.dataset.k; poe('ped-lingua', lg); tela(); }
};
document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b) A[b.dataset.a](b); });
document.addEventListener('input', e => { const t = e.target; if (t.name === 'pag') { d.pag = t.value; $('#vv').hidden = d.pag === 'paid'; } else if (t.id === 'alc') d.alc = t.checked; else d[t.id] = t.value; marca(); papel(); });
document.addEventListener('submit', e => { e.preventDefault(); A.imp(); });
novo(); Tema.aplicar(L.marca); document.querySelector('meta[name=referrer]').insertAdjacentHTML('afterend', `<meta name="theme-color" content="${L.barra}">`); tela();
}
