// Página dos dois juntos: a ligação, para tocar e ver. É uma demonstração desenhada; a ligação real ainda não está no app.
{
let e = 0; const bt = (k, n) => `<button type="button" data-e="${n}">${k}</button>`, est = k => `<span class="est1">${k}</span>`;
const pinta = (vai = '') => { const sobe = vai === 'sobe'; $('fx').innerHTML = `<div><h4>${T('v.1')}</h4><small dir="ltr">DELIVERY 1924</small><strong>£23.00</strong><small dir="ltr">2 x Lamb kebab, 1 x Chips</small>${e === 0 ? bt(T('b.ace'), 1) : est([, T('b.sr'), T('b.ss'), T('b.se')][e])}</div><i class="${vai ? 'vai' : ''}" style="--o:${sobe ? 'bottom' : 'top'}"></i><div aria-live="polite"><h4>${T('d.fo2') && $('abas').children[1].textContent}</h4>${e === 0 ? '<p class="vz">· · ·</p>' : `<small dir="ltr">10 Example Street, Weymouth</small><strong>£23.00 · ${T('p.cash')}</strong>${e === 1 ? bt(T('b.ss'), 2) : e === 2 ? bt(T('d.entregue'), 3) : est('✓ ' + T('d.entregue'))}`}</div>${e === 3 ? `<button type="button" class="dn" data-e="0">↺</button>` : ''}`; };
$('fx').onclick = x => { const b = x.target.closest('button'); if (!b) return; e = +b.dataset.e; pinta(e === 1 ? 'desce' : e ? 'sobe' : ''); $('fx').querySelector('button')?.focus({ preventScroll: true }); };
ao.push(() => setTimeout(pinta));
}
