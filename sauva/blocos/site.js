// Língua das páginas Pedidos e Juntos. A escolha vale também para o site do Driver e para a demonstração.
{
const $ = i => document.getElementById(i), h = document.documentElement, le = k => { try { return localStorage.getItem(k); } catch { return null; } }, NOMES = { en: 'English', pt: 'Português', es: 'Español', fr: 'Français', de: 'Deutsch', it: 'Italiano', nl: 'Nederlands', pl: 'Polski', ro: 'Română', tr: 'Türkçe', ar: 'العربية', ur: 'اردو' };
const lingua = k => { h.lang = k; h.dir = k === 'ar' || k === 'ur' ? 'rtl' : 'ltr'; $('lin').textContent = k.toUpperCase(); for (const e of document.querySelectorAll('[data-t]')) e.textContent = S_LINGUAS[k].t[e.dataset.t]; for (const b of $('mn').children) b.setAttribute('aria-current', b.dataset.l === k); setTimeout(() => { for (const e of document.querySelectorAll('[data-n]')) e.textContent = $('abas').children[e.dataset.n].textContent; }); };
const menu = v => { $('mn').hidden = !v; $('lin').setAttribute('aria-expanded', v); };
$('mn').innerHTML = Object.entries(NOMES).map(([k, n]) => `<button type="button" data-l="${k}" lang="${k}" dir="ltr"><b>${k.toUpperCase()}</b><span>${n}</span></button>`).join(''); $('lin').onclick = () => menu($('mn').hidden);
$('mn').onclick = e => { const b = e.target.closest('button'); if (!b) return; const k = b.dataset.l; lingua(k); menu(false); $('lin').focus({ preventScroll: true }); try { localStorage.setItem('ds-lingua', k); localStorage.setItem('ped-lingua', k); } catch {} $('hf')?.contentWindow.location.reload(); };
addEventListener('pointerdown', e => { if (!e.target.closest('nav')) menu(false); }); addEventListener('keydown', e => { if (e.key === 'Escape') menu(false); });
lingua([le('ds-lingua'), ...(navigator.languages || [])].map(x => String(x || '').slice(0, 2).toLowerCase()).find(x => S_LINGUAS[x]) || 'en');
}
