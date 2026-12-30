// Comum às páginas Pedidos e Juntos: língua, conta da comissão. A língua vale também para o site do Driver e para a demonstração.
const $ = i => document.getElementById(i), H = document.documentElement, le = k => { try { return localStorage.getItem(k); } catch { return null; } }, poe = (k, v) => { try { localStorage.setItem(k, v); } catch {} }; let lg = 'en'; const T = k => TX[lg][k], ao = []; // ao = o que refazer quando a língua muda
const libra = p => '\u2066£' + (p / 100).toFixed(2) + '\u2069';
{
const NOMES = { en: 'English', pt: 'Português', es: 'Español', fr: 'Français', de: 'Deutsch', it: 'Italiano', nl: 'Nederlands', pl: 'Polski', ro: 'Română', tr: 'Türkçe', ar: 'العربية', ur: 'اردو' };
const baixa = k => TX[k] ? Promise.resolve() : new Promise((ok, no) => { const s = document.createElement('script'); s.src = '../blocos/t-' + k + '.js'; s.onload = ok; s.onerror = no; document.head.append(s); });
let ped = 0; const lingua = async k => { const eu = ++ped; try { await baixa(k); } catch { k = 'en'; } if (eu !== ped) return; lg = k; // vale a última escolha, mesmo que a anterior chegue depois
  H.lang = k; H.dir = k === 'ar' || k === 'ur' ? 'rtl' : 'ltr'; $('lin').textContent = k.toUpperCase(); for (const e of document.querySelectorAll('[data-t]')) e.textContent = T(e.dataset.t); for (const b of $('mn').children) b.setAttribute('aria-current', b.dataset.l === k); setTimeout(() => { for (const e of document.querySelectorAll('[data-n]')) e.textContent = $('abas').children[e.dataset.n].textContent; }); for (const f of ao) f(); };
const menu = v => { $('mn').hidden = !v; $('lin').setAttribute('aria-expanded', v); };
$('mn').innerHTML = Object.entries(NOMES).map(([k, n]) => `<button type="button" data-l="${k}" lang="${k}" dir="ltr"><b>${k.toUpperCase()}</b><span>${n}</span></button>`).join(''); $('lin').onclick = () => menu($('mn').hidden);
$('mn').onclick = e => { const b = e.target.closest('button'); if (!b) return; poe('ds-lingua', b.dataset.l); poe('ped-lingua', b.dataset.l); lingua(b.dataset.l); menu(false); $('lin').focus({ preventScroll: true }); };
addEventListener('pointerdown', e => { if (!e.target.closest('nav')) menu(false); }); addEventListener('keydown', e => { if (e.key === 'Escape') menu(false); });
const conta = () => { const n = +$('r1').value, m = +$('r2').value, c = +$('r3').value, v = Math.round(n * m * 52 * c / 100), nos = +$('b2').dataset.v, t = Math.max(v, nos); $('o1').textContent = n; $('o2').textContent = '£' + m; $('o3').textContent = c + '%'; $('v1').textContent = '£' + v.toLocaleString('en-GB'); $('b1').style.width = v / t * 100 + '%'; $('b2').style.width = nos / t * 100 + '%'; };
if ($('r1')) { for (const i of ['r1', 'r2', 'r3']) $(i).oninput = conta; conta(); }
const k0 = [le('ds-lingua'), ...(navigator.languages || [])].map(x => String(x || '').slice(0, 2).toLowerCase()).find(x => NOMES[x]) || 'en'; addEventListener('DOMContentLoaded', () => lingua(k0)); // só depois do script da página, mesmo em internet lenta
}
