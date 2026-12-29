// Transforma o texto lido da etiqueta numa ordem. Sem tela, para poder ser testado.
// Código postal que existe na região? É a prova de que a leitura está certa.
const cepExiste = c => { const z = typeof CEPS !== 'undefined' ? CEPS : typeof require !== 'undefined' ? require('../app/ceps.js') : null, [a, b] = c.split(' '), l = z?.z[a]; if (!l) return false; for (let i = 0; i < l.length; i += 11) if (l.startsWith(b, i)) return true; return false; };
// Letra e número parecidos (O e 0, S e 5): só troca quando o resultado é um código postal que existe.
function cepParecido(l) {
  const N = { O: 0, Q: 0, D: 0, I: 1, L: 1, S: 5, B: 8, Z: 2, G: 6, T: 7, A: 4 }, A = { 0: 'O', 1: 'I', 5: 'S', 8: 'B', 2: 'Z', 6: 'G', 4: 'A', 7: 'T' }, n = c => N[c] ?? c, a = c => A[c] ?? c;
  for (const m of l.toUpperCase().matchAll(/(?<![A-Z0-9])([A-Z0-9]{2})([A-Z0-9]{1,2})\s*([A-Z0-9])([A-Z0-9]{2})(?![A-Z0-9])/g)) { const c = [...m[1]].map(a).join('') + [...m[2]].map(n).join('') + ' ' + n(m[3]) + [...m[4]].map(a).join(''); if (cepExiste(c)) return { c, m: m[0], i: m.index }; }
  return null;
}
// Cidade com uma ou duas letras trocadas volta ao nome certo.
const CIDADES = ['Weymouth', 'Portland', 'Dorchester', 'Chickerell', 'Bridport'];
const trocas = (a, b) => { let l = [...Array(b.length + 1).keys()]; for (let i = 1; i <= a.length; i++) { const n = [i]; for (let j = 1; j <= b.length; j++) n[j] = Math.min(l[j] + 1, n[j - 1] + 1, l[j - 1] + (a[i - 1] !== b[j - 1])); l = n; } return l[b.length]; };
const cidadeCerta = s => /^[a-z0-9 ]{6,13}$/i.test(s) && CIDADES.find(c => trocas(s.toLowerCase().replace(/ /g, ''), c.toLowerCase()) <= 2) || s;
// 12BHigh Street -> 12B High Street; a primeira letra da rua volta a ser maiúscula.
const arruma = s => s.replace(/\b0(?=[a-z]{3})/g, 'O').replace(/([a-z]{2})(Road|Street|Lane|Avenue|Close|Drive|Way|Crescent|Gardens|Terrace|Place|Court|Grove|Square|Hill|Row|Walk|Rise|Park)\b/g, '$1 $2').replace(/^(\d+[A-Z]?)(?=[A-Z][a-z]{2})/, '$1 ').replace(/^(\d+[a-z]?\s+)([a-z])/i, (_, a, b) => a + b.toUpperCase());
function analisarEtiqueta(texto, loja) {
  const L = texto.split('\n').map(s => s.replace(/[|_~“”"]/g, ' ').replace(/\s+/g, ' ').trim()).filter(Boolean), tudo = L.join('\n');
  const num = s => s.replace(/\D/g, ''), junta = s => s.replace(/\s/g, '').toUpperCase();
  const RE = /\b([A-Z]{1,2}\d[A-Z\d]?)\s*(\d[A-Z]{2})\b/i;
  let i = -1, pc = '';
  L.forEach((l, k) => { const m = RE.exec(l); if (m && junta(m[1] + m[2]) !== junta(loja.postcode)) { if (i < 0) { i = k; pc = (m[1] + ' ' + m[2]).toUpperCase(); } } });
  let endereco = '';
  if (i < 0 || !cepExiste(pc)) for (let k = 0; k < L.length; k++) { const r = cepParecido(L[k]); if (r && junta(r.c) !== junta(loja.postcode)) { L[k] = L[k].slice(0, r.i) + r.c + L[k].slice(r.i + r.m.length); i = k; pc = r.c; break; } }
  if (i >= 0) {
    const fora = /order|customer|details|deliver|total|tel|call|code|\d{2}\/\d{2}\/\d{2,4}|\d{2}:\d{2}/i, antes = [], mesma = L[i].replace(RE, '').replace(/[,\s]+$/, '');
    for (let k = i - 1; k >= 0 && k >= i - 4 && !fora.test(L[k]); k--) { antes.unshift(L[k]); if (/^\W*\d+[a-z]?\b/i.test(L[k])) { if (k && /\b(flat|apartment|apt|unit|room|floor|hotel|house|court|lodge)\b/i.test(L[k - 1]) && !fora.test(L[k - 1])) antes.unshift(L[k - 1]); break; } }
    const n = antes.findIndex(l => /^\W*\d+[a-z]?\b|\b(flat|apartment|apt|unit|room|floor|hotel|house|court|lodge)\b/i.test(l));
    endereco = [...(n >= 0 ? antes.slice(n) : antes.slice(-2)), mesma, pc].map(s => s.replace(/^[^A-Za-z0-9]+|[^A-Za-z0-9)]+$/g, '')).filter(Boolean).map(cidadeCerta).map(arruma).join(', ');
  }
  const fones = (tudo.match(/(?:\+44|0)[\d ]{9,13}/g) || []).map(s => s.trim()).filter(s => { const d = num(s); return d.length >= 10 && d.length <= 12 && d !== loja.telefone; });
  const plataforma = /verification|customer\s*id/i.test(tudo);
  const tot = [...tudo.matchAll(/(sub\s*)?total\D{0,12}(\d{1,3}[.,]\d{2})\b/gi)].filter(m => !m[1]).pop();
  const cobrar = plataforma || !tot ? 0 : Math.round(parseFloat(tot[2].replace(',', '.')) * 100);
  return { numero: plataforma ? '' : (/order\s*n\w*\W*(\d{1,5})\b/i.exec(tudo) || [])[1] || '', tipo: plataforma ? 'plataforma' : 'loja', endereco, cepCerto: !!pc && cepExiste(pc), telefone: fones[0] || '', codigo: (/verification\s*code\W*(\d[\d ]{2,14}\d)/i.exec(tudo) || [])[1] || '',
    ...(d => d ? { mi: parseFloat(d[1].replace(',', '.')) / (/km/i.test(d[2]) ? 1.609344 : 1) } : {})(/\b(\d{1,2}[.,]\d)\s*(mile|km)/i.exec(tudo)),
    cobrar, pagoDuvida: !cobrar && !plataforma, alcool: /\b(beer|wine|lager|cider|vodka|alcohol)\b/i.test(tudo) };
}
// sauva1|número|endereço|telefone|pence a receber|paid, cash ou card|a = tem álcool|recado para o entregador (os três últimos podem faltar)
function pedidoDoCodigo(q) {
  const [v, numero, endereco, telefone, p, pg, al, nota = ''] = String(q || '').split('|'); if (v !== 'sauva1' || !endereco || !/^\d{1,6}$/.test(p)) return null;
  return { numero: numero.slice(0, 12), tipo: 'loja', endereco: endereco.slice(0, 200), cepCerto: true, telefone: telefone.replace(/[^\d+ ]/g, '').slice(0, 18), codigo: '', cobrar: pg === 'paid' ? 0 : +p, pagoDuvida: false, alcool: al === 'a', fraca: false, ...(pg === 'cash' || pg === 'card' ? { paga: pg } : {}), ...(nota.trim() ? { nota: nota.trim().slice(0, 120) } : {}) };
}
// O QR do sistema da loja traz o código postal: se for outro, a leitura fica em dúvida.
function cepDiferente(q, endereco, loja) {
  let s = q; try { s = decodeURIComponent(String(q || '').replace(/\+/g, ' ')); } catch {} const j = x => x.replace(/\s/g, '').toUpperCase(), l = [...s.matchAll(/\b([A-Z]{1,2}\d[A-Z\d]?)\s*(\d[A-Z]{2})\b/gi)].map(m => j(m[0])).filter(c => c !== j(loja.postcode || ''));
  return l.length > 0 && !l.some(c => j(endereco || '').endsWith(c));
}
if (typeof module !== 'undefined') module.exports = Object.assign(analisarEtiqueta, { pedidoDoCodigo, cepDiferente });
