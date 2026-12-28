// Regras do negócio, sem tela. Dinheiro sempre em pence inteiros.
const Contas = {
  pence(t) {
    const s = String(t ?? '').replace(/[£\s]/g, '').replace(',', '.');
    if (s === '') return 0;
    return /^\d+(\.\d{0,2})?$/.test(s) ? Math.round(parseFloat(s) * 100) : null;
  },
  libras: p => (p < 0 ? '-' : '') + '£' + (Math.abs(p) / 100).toFixed(2),
  // Com hora combinada (t.ate), o tempo pago para nela, até o driver tocar em "Continuar contando".
  minutos: (t, agora) => Math.max(0, Math.floor((Math.min(t.fim || agora, t.ate || Infinity) - t.inicio) / 60000)),
  // Minutos além do combinado: ficam registrados, não são cobrados.
  alem: (t, agora) => t.ate ? Math.max(0, Math.floor(((t.fim || agora) - t.ate) / 60000)) : 0,
  // Acordo da loja: por minuto, por 15 minutos ou por hora. Vai para o mais próximo, sem favorecer ninguém, e só no fechamento.
  pagos: (m, conta) => conta > 1 ? Math.round(m / conta) * conta : m,
  resumo(t, ordens, agora) {
    const real = Contas.minutos(t, agora), min = t.fim ? Contas.pagos(real, t.conta) : real, ok = ordens.filter(o => o.estado === 'entregue'), pagas = ok.filter(o => !o.cortesia);
    const tempo = Math.round(min * t.porHora / 60), extra = pagas.length * t.porOrdem;
    const tentativas = ordens.filter(o => o.estado === 'falhou').length, viagem = t.pagaTentativa === false ? 0 : tentativas * t.porOrdem;
    const km = Contas.dist([...(t.porMilha ? pagas : ok), ...(t.pagaTentativa === false ? [] : ordens.filter(o => o.estado === 'falhou'))].reduce((s, o) => s + (o.mi || 0), 0), t.unidade), percurso = Math.round(km * (t.porMilha || 0));
    return { min, real, alem: Contas.alem(t, agora), km, percurso, entregues: ok.length, cortesias: ok.length - pagas.length, tempo, extra, tentativas, viagem, ganho: tempo + extra + viagem + percurso,
      recebido: ok.reduce((s, o) => s + (o.recebido || 0), 0), // tudo o que os clientes pagaram na porta
      loja: ok.reduce((s, o) => s + (o.naLoja ? 0 : o.recebido || 0), 0), // o que ainda está com o driver
      falta: ok.reduce((s, o) => s + Math.max(0, (o.cobrar || 0) - (o.recebido || 0)), 0) };
  },
  // Distância guardada sempre em milhas; mostra e paga na unidade da loja, com uma casa decimal.
  dist: (mi, u) => Math.round((mi || 0) * (u === 'km' ? 1.609344 : 1) * 10) / 10,
  // Número único: ano, mês e dia do turno + a ordem do dia. Não se repete e diz quando foi.
  dia: ts => { const d = new Date(ts), z = n => String(n).padStart(2, '0'); return String(d.getFullYear()).slice(2) + z(d.getMonth() + 1) + z(d.getDate()); },
  codigo: (t, o) => o.seq ? Contas.dia(t.inicio) + '-' + String(o.seq).padStart(2, '0') : '',
  // O dia pode ter mais de um turno: a contagem continua. Número apagado não volta a ser usado.
  proximo: (t, ordens, outros) => 1 + Math.max(0, t.seq || 0, ...ordens.map(o => o.seq || 0), ...outros.filter(x => x.id !== t.id && Contas.dia(x.inicio) === Contas.dia(t.inicio)).flatMap(x => [x.seq || 0, ...(x.ordens || []).map(o => o.seq || 0)])),
  // Primeiro dia do período a que o turno pertence. Semana começa na segunda; ano = ano fiscal.
  periodo(ts, tipo, fiscal = [1, 1]) {
    const d = new Date(ts); d.setHours(0, 0, 0, 0);
    if (tipo === 'semana') d.setDate(d.getDate() - (d.getDay() + 6) % 7);
    if (tipo === 'mes') d.setDate(1);
    if (tipo === 'ano') { const i = new Date(d.getFullYear(), fiscal[0] - 1, fiscal[1]); if (d < i) i.setFullYear(i.getFullYear() - 1); return i.getTime(); }
    return d.getTime();
  },
  duracao: m => `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, '0')}`,
  // "17:30" vira o último 17:30 que já passou (serve para turnos que atravessam a meia-noite).
  hora(hhmm, ref) {
    const m = /^(\d{1,2}):(\d{2})/.exec(hhmm || ''); if (!m) return null;
    const d = new Date(ref); d.setHours(+m[1], +m[2], 0, 0);
    if (d > ref) d.setDate(d.getDate() - 1);
    return d.getTime();
  },
  // O próximo "23:00" depois do início do turno.
  depois(hhmm, ref) { const m = /^(\d{1,2}):(\d{2})/.exec(hhmm || ''); if (!m) return null; const d = new Date(ref); d.setHours(+m[1], +m[2], 0, 0); if (d <= ref) d.setDate(d.getDate() + 1); return d.getTime(); },
  postcode(s) {
    const m = /\b([A-Z]{1,2}\d[A-Z\d]?)\s*(\d[A-Z]{2})\b/i.exec(s || '');
    return m ? (m[1] + ' ' + m[2]).toUpperCase() : '';
  },
  // Só com o código postal o mapa não acha a porta: exige número ou nome antes dele.
  faltaCasa(s) { const r = (s || '').replace(/\b[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}\b/i, ''); return !/\d/.test(r); },
  google: e => 'https://www.google.com/maps/dir/?api=1&travelmode=driving&destination=' + encodeURIComponent(e),
  // Frases prontas: o driver lê na língua dele, o cliente recebe na sua. Tradução feita antes, sem adivinhar na hora.
  FRASES: ['Estou na porta com o seu pedido.', 'Chego em 5 minutos.', 'Não acho a sua porta. Pode me ajudar?', 'Pode descer, por favor?', 'Vou ligar agora. Atenda, por favor.', 'Vou me atrasar um pouco. Desculpe.'],
  sms: (n, loja, frase) => 'sms:' + n + '?&body=' + encodeURIComponent(loja + ': ' + frase),
  waze: e => 'https://waze.com/ul?navigate=yes&q=' + encodeURIComponent(e),
  varias(l) { const v = l.slice(0, 4), f = v.pop(); return Contas.google(f) + '&waypoints=' + encodeURIComponent(v.join('|')); },
  // Ao fechar o turno só ficam números: nada que identifique o cliente.
  limpar: ({ id, numero, tipo, cobrar, recebido, estado, saida, entregue, criada, foto, seq, mi, est, contatos, naLoja, cortesia }) =>
    ({ id, numero: tipo === 'loja' ? numero : '', tipo, cobrar, recebido, estado, saida, entregue, criada, seq, mi, est, contatos, naLoja, cortesia, ...(foto ? { foto } : {}) }),
  // Turnos fechados colados de outro aparelho. Só passa o que é número ou marca conhecida; o resto fica de fora.
  lerTurnos(txt) {
    let j; try { j = JSON.parse(txt.replace(/[“”]/g, '"').slice(txt.indexOf('['), txt.lastIndexOf(']') + 1)); } catch { return []; }
    const id = x => /^[a-z0-9]{2,40}$/i.test(x), n = (o, ks) => Object.fromEntries(ks.filter(k => Number.isFinite(o[k]) && o[k] >= 0).map(k => [k, o[k]])), l = (o, ks) => Object.fromEntries(ks.filter(k => typeof o[k] === 'boolean').map(k => [k, o[k]]));
    return (Array.isArray(j) ? j : []).filter(t => t && id(t.id) && t.inicio > 0 && t.fim > t.inicio && Array.isArray(t.ordens)).map(t => ({ id: t.id, porHora: 0, porOrdem: 0, ...n(t, ['inicio', 'fim', 'ate', 'porHora', 'porOrdem', 'porMilha', 'conta', 'seq']), unidade: t.unidade === 'km' ? 'km' : 'mi', ...l(t, ['pagaTentativa']),
      ordens: t.ordens.filter(o => o && id(o.id)).map(o => ({ id: o.id, cobrar: 0, recebido: 0, ...n(o, ['cobrar', 'recebido', 'saida', 'entregue', 'criada', 'seq', 'mi', 'naLoja']), ...l(o, ['est', 'cortesia']), tipo: o.tipo === 'loja' ? 'loja' : 'plataforma', numero: /^\d{1,6}$/.test(o.numero) ? String(o.numero) : '', estado: o.estado === 'falhou' ? 'falhou' : 'entregue' })) }));
  },
  // Uma ou várias etiquetas; a mesma ordem lida duas vezes entra uma só.
  lerVarias(txt) {
    const a = txt.indexOf('{'), b = txt.lastIndexOf('}'); let j; try { j = JSON.parse(txt.slice(a, b + 1)); } catch { return []; }
    const v = new Set();
    return (Array.isArray(j.ordens) ? j.ordens : [j]).slice(0, 20).map(o => Contas.lerResposta(JSON.stringify(o || {}))).filter(o => { if (!o || !(o.endereco || o.numero || o.telefone)) return false; const k = o.numero && (o.numero + '|' + o.endereco).toUpperCase().replace(/[^A-Z0-9|]/g, ''); if (k && v.has(k)) return false; v.add(k); return true; });
  },
  milhas(s) { const m = /(\d{1,3}(?:[.,]\d+)?)\s*(mi|km)/i.exec(s); return m ? { mi: parseFloat(m[1].replace(',', '.')) / (/km/i.test(m[2]) ? 1.609344 : 1) } : {}; },
  lerResposta(txt) {
    const a = txt.indexOf('{'), b = txt.lastIndexOf('}'); if (a < 0 || b < a) return null;
    let j; try { j = JSON.parse(txt.slice(a, b + 1)); } catch { return null; }
    const s = v => (v == null ? '' : String(v)).trim().slice(0, 200), c = Contas.pence(j.cobrar);
    return { numero: s(j.numero).slice(0, 20), tipo: j.tipo === 'plataforma' ? 'plataforma' : 'loja', endereco: s(j.endereco),
      telefone: s(j.telefone).replace(/[^\d+ ]/g, ''), codigo: s(j.codigo).slice(0, 20), ...Contas.milhas(s(j.distancia)), cobrar: c || 0, pagoDuvida: j.pago !== true && !c, alcool: j.alcool === true };
  }
};
if (typeof module !== 'undefined') module.exports = Contas;
