// Regras do negócio, sem tela. Dinheiro sempre em pence inteiros.
const Contas = {
  pence(t) {
    const s = String(t ?? '').replace(/[£\s]/g, '').replace(',', '.');
    if (s === '') return 0;
    return /^\d+(\.\d{0,2})?$/.test(s) ? Math.round(parseFloat(s) * 100) : null;
  },
  libras: p => (p < 0 ? '-' : '') + '£' + (Math.abs(p) / 100).toFixed(2),
  // O ganho por tempo é proporcional aos minutos completos.
  minutos: (t, agora) => Math.max(0, Math.floor(((t.fim || agora) - t.inicio) / 60000)),
  resumo(t, ordens, agora) {
    const min = Contas.minutos(t, agora), ok = ordens.filter(o => o.estado === 'entregue');
    const tempo = Math.round(min * t.porHora / 60), extra = ok.length * t.porOrdem;
    const tentativas = ordens.filter(o => o.estado === 'falhou').length, viagem = t.pagaTentativa === false ? 0 : tentativas * t.porOrdem;
    return { min, entregues: ok.length, tempo, extra, tentativas, viagem, ganho: tempo + extra + viagem,
      loja: ok.reduce((s, o) => s + (o.recebido || 0), 0),
      falta: ok.reduce((s, o) => s + Math.max(0, (o.cobrar || 0) - (o.recebido || 0)), 0) };
  },
  duracao: m => `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, '0')}`,
  // "17:30" vira o último 17:30 que já passou (serve para turnos que atravessam a meia-noite).
  hora(hhmm, ref) {
    const m = /^(\d{1,2}):(\d{2})/.exec(hhmm || ''); if (!m) return null;
    const d = new Date(ref); d.setHours(+m[1], +m[2], 0, 0);
    if (d > ref) d.setDate(d.getDate() - 1);
    return d.getTime();
  },
  postcode(s) {
    const m = /\b([A-Z]{1,2}\d[A-Z\d]?)\s*(\d[A-Z]{2})\b/i.exec(s || '');
    return m ? (m[1] + ' ' + m[2]).toUpperCase() : '';
  },
  // Só com o código postal o mapa não acha a porta: exige número ou nome antes dele.
  faltaCasa(s) { const r = (s || '').replace(/\b[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}\b/i, ''); return !/\d/.test(r); },
  google: e => 'https://www.google.com/maps/dir/?api=1&travelmode=driving&destination=' + encodeURIComponent(e),
  waze: e => 'https://waze.com/ul?navigate=yes&q=' + encodeURIComponent(e),
  varias(l) { const v = l.slice(0, 4), f = v.pop(); return Contas.google(f) + '&waypoints=' + encodeURIComponent(v.join('|')); },
  // Ao fechar o turno só ficam números: nada que identifique o cliente.
  limpar: ({ id, numero, tipo, cobrar, recebido, estado, saida, entregue, criada, foto }) =>
    ({ id, numero: tipo === 'loja' ? numero : '', tipo, cobrar, recebido, estado, saida, entregue, criada, ...(foto ? { foto } : {}) }),
  // Uma ou várias etiquetas; a mesma ordem lida duas vezes entra uma só.
  lerVarias(txt) {
    const a = txt.indexOf('{'), b = txt.lastIndexOf('}'); let j; try { j = JSON.parse(txt.slice(a, b + 1)); } catch { return []; }
    const v = new Set();
    return (Array.isArray(j.ordens) ? j.ordens : [j]).slice(0, 20).map(o => Contas.lerResposta(JSON.stringify(o || {}))).filter(o => { if (!o || !(o.endereco || o.numero || o.telefone)) return false; const k = o.numero && (o.numero + '|' + o.endereco).toUpperCase().replace(/[^A-Z0-9|]/g, ''); if (k && v.has(k)) return false; v.add(k); return true; });
  },
  lerResposta(txt) {
    const a = txt.indexOf('{'), b = txt.lastIndexOf('}'); if (a < 0 || b < a) return null;
    let j; try { j = JSON.parse(txt.slice(a, b + 1)); } catch { return null; }
    const s = v => (v == null ? '' : String(v)).trim().slice(0, 200), c = Contas.pence(j.cobrar);
    return { numero: s(j.numero).slice(0, 20), tipo: j.tipo === 'plataforma' ? 'plataforma' : 'loja', endereco: s(j.endereco),
      telefone: s(j.telefone).replace(/[^\d+ ]/g, ''), codigo: s(j.codigo).slice(0, 20), cobrar: c || 0, pagoDuvida: j.pago !== true && !c, alcool: j.alcool === true };
  }
};
if (typeof module !== 'undefined') module.exports = Contas;
