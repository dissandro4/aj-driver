// Transforma o texto lido da etiqueta numa ordem. Sem tela, para poder ser testado.
function analisarEtiqueta(texto, loja) {
  const L = texto.split('\n').map(s => s.replace(/[|_~“”"]/g, ' ').replace(/\s+/g, ' ').trim()).filter(Boolean), tudo = L.join('\n');
  const num = s => s.replace(/\D/g, ''), junta = s => s.replace(/\s/g, '').toUpperCase();
  const RE = /\b([A-Z]{1,2}\d[A-Z\d]?)\s*(\d[A-Z]{2})\b/i;
  let i = -1, pc = '';
  L.forEach((l, k) => { const m = RE.exec(l); if (m && junta(m[1] + m[2]) !== junta(loja.postcode)) { if (i < 0) { i = k; pc = (m[1] + ' ' + m[2]).toUpperCase(); } } });
  let endereco = '';
  if (i >= 0) {
    const fora = /order|customer|details|deliver|total|tel|call|code|\d{2}\/\d{2}\/\d{2,4}|\d{2}:\d{2}/i, antes = [], mesma = L[i].replace(RE, '').replace(/[,\s]+$/, '');
    for (let k = i - 1; k >= 0 && k >= i - 4 && !fora.test(L[k]); k--) { antes.unshift(L[k]); if (/^\W*\d+[a-z]?\b/i.test(L[k])) break; }
    const n = antes.findIndex(l => /^\W*\d+[a-z]?\b/i.test(l));
    endereco = [...(n >= 0 ? antes.slice(n) : antes.slice(-2)), mesma, pc].map(s => s.replace(/^[^A-Za-z0-9]+|[^A-Za-z0-9)]+$/g, '')).filter(Boolean).join(', ');
  }
  const fones = (tudo.match(/(?:\+44|0)[\d ]{9,13}/g) || []).map(s => s.trim()).filter(s => { const d = num(s); return d.length >= 10 && d.length <= 12 && d !== loja.telefone; });
  const plataforma = /verification|customer\s*id/i.test(tudo);
  const tot = [...tudo.matchAll(/(sub\s*)?total\D{0,12}(\d{1,3}[.,]\d{2})\b/gi)].filter(m => !m[1]).pop();
  const cobrar = plataforma || !tot ? 0 : Math.round(parseFloat(tot[2].replace(',', '.')) * 100);
  return { numero: plataforma ? '' : (/order\s*n\w*\W*(\d{1,5})\b/i.exec(tudo) || [])[1] || '', tipo: plataforma ? 'plataforma' : 'loja', endereco, telefone: fones[0] || '', codigo: (/verification\s*code\W*(\d[\d ]{2,14}\d)/i.exec(tudo) || [])[1] || '',
    ...(d => d ? { mi: parseFloat(d[1].replace(',', '.')) / (/km/i.test(d[2]) ? 1.609344 : 1) } : {})(/\b(\d{1,2}[.,]\d)\s*(mile|km)/i.exec(tudo)),
    cobrar, pagoDuvida: !cobrar && !plataforma, alcool: /\b(beer|wine|lager|cider|vodka|alcohol)\b/i.test(tudo) };
}
if (typeof module !== 'undefined') module.exports = analisarEtiqueta;
