// Que entrega fazer primeiro: menor volta saindo de onde o driver está e regressando à loja.
// Distância em linha reta entre códigos postais, no próprio telefone: nenhum endereço sai daqui. O trânsito fica com o mapa.
const Rota = {
  pos(e) {
    const m = [...String(e || '').toUpperCase().matchAll(/\b([A-Z]{1,2}\d[A-Z\d]?)\s*(\d[A-Z]{2})\b/g)].pop(), s = m && CEPS.z[m[1]]; if (!s) return null;
    const p = [], perto = [];
    for (let i = 0; i < s.length; i += 11) { const x = [CEPS.la + s.slice(i + 3, i + 7) / 1e4, CEPS.lo + s.slice(i + 7, i + 11) / 1e4]; if (s.startsWith(m[2], i)) p.push(x); else if (s[i] === m[2][0]) perto.push(x); }
    const l = p.length ? p : perto; // código novo demais: centro do setor
    return l.length ? [0, 1].map(j => l.reduce((t, x) => t + x[j], 0) / l.length) : null;
  },
  km: (a, b) => Math.hypot((a[0] - b[0]) * 111.2, (a[1] - b[1]) * 111.2 * Math.cos(a[0] * Math.PI / 180)),
  // Volta inteira + um pouco da espera de cada cliente (desempata o sentido da volta).
  melhor(de, ps, fim) {
    let b = Infinity, r = [];
    const ir = (at, falta, km, custo, v) => {
      if (custo + km >= b) return; if (!falta.length) { const c = custo + km + Rota.km(at, fim); if (c < b) { b = c; r = v; } return; }
      const l = falta.map(i => [Rota.km(at, ps[i]), i]).sort((x, y) => x[0] - y[0]); if (falta.length > 8) l.length = 1; // muitas: segue a mais perto
      for (const [d, i] of l) ir(ps[i], falta.filter(x => x !== i), km + d, custo + (km + d) * .1, [...v, i]);
    };
    ir(de, ps.map((_, i) => i), 0, 0, []); return r;
  },
  // Sai da loja; se a última coisa que fez foi entregar, sai dessa casa. Endereço sem posição vai para o fim.
  ordenar(abertas, feitas, loja) {
    const casa = Rota.pos(loja); if (!casa || !abertas.length) return abertas;
    const ult = feitas.filter(o => o.entregue).sort((a, b) => b.entregue - a.entregue)[0], nova = Math.max(...abertas.map(o => o.criada || 0));
    const de = ult && ult.entregue > nova && Rota.pos(ult.endereco) || casa, com = [], sem = [];
    for (const o of abertas) { const p = Rota.pos(o.endereco); p ? com.push([o, p]) : sem.push({ ...o, semPosicao: true }); }
    let at = de; // km = linha reta desde a parada anterior
    return [...Rota.melhor(de, com.map(x => x[1]), casa).map(i => { const [o, p] = com[i], km = Rota.km(at, p); at = p; return { ...o, km }; }), ...sem];
  }
};
if (typeof module !== 'undefined') module.exports = Rota;
