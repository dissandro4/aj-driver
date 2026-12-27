// Veste o app com a marca da loja: tira as cores da logo e aplica um dos modelos. Sem LOJA.marca vale o visual do index.html.
const Tema = (() => {
  const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), hex = c => '#' + c.map(v => Math.round(Math.min(255, Math.max(0, v))).toString(16).padStart(2, '0')).join('');
  const mix = (a, b, k) => { const x = rgb(a), y = rgb(b); return hex(x.map((v, i) => v + (y[i] - v) * k)); };
  const lum = h => { const c = rgb(h).map(v => (v /= 255) <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; };
  const contraste = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
  // Escurece sem virar marrom: laranja e amarelo caminham para o vermelho, como numa brasa.
  const matiz = h => { const c = rgb(h), hi = Math.max(...c), s = hi - Math.min(...c); return s < 40 ? -1 : 60 * (hi === c[0] ? ((c[1] - c[2]) / s + 6) % 6 : hi === c[1] ? (c[2] - c[0]) / s + 2 : (c[0] - c[1]) / s + 4); };
  const escuro = (h, k) => { const m = matiz(h); if (m < 12 || m > 62) return mix(h, '#000000', k); const c = rgb(h), hi = Math.max(...c), lo = Math.min(...c) * .45; return mix(hex([hi, lo + (hi - lo) * (.06 + (m - 12) * .0025), lo]), '#000000', k); };
  // Aproxima a cor do preto ou do branco até ficar legível sobre o fundo.
  const ate = (cor, fundo, alvo) => { const p = lum(fundo) > .3 ? '#000000' : '#ffffff'; let c = cor; for (let k = 0; k <= 1.001 && contraste(c, fundo) < alvo; k += .05) c = mix(cor, p, k); return c; };
  const sobre = c => contraste('#ffffff', c) >= 4.5 ? '#ffffff' : [.86, .94, 1].map(k => mix(c, '#000000', k)).find(x => contraste(x, c) >= 4.5) || '#000000';
  const vidro = { v1: '#ffffff1c', v2: '#ffffff24', v3: '#ffffff33', v4: '#ffffff4d', campo: '#0000004d', t: '#ffffff', esquema: 'dark' };
  const MODELOS = {
    vidro: { nome: 'Glass', monta: (c, d) => { const bg = escuro(c, .8); return { ...vidro, bg, fundo: `radial-gradient(circle at 90% 0,${escuro(c, .25)} 0,transparent 42%),radial-gradient(circle at 0 60%,${escuro(c, .5)} 0,transparent 55%),${bg}`, folha: escuro(c, .64), y: ate(d, escuro(c, .5), 3), soft: mix(c, '#ffffff', .82), ra: '22px' }; } },
    noite: { nome: 'Night', monta: (c, d) => { const bg = mix('#0b0c0f', c, .05); return { ...vidro, v1: '#ffffff0f', v2: '#ffffff14', v3: '#ffffff1f', bg, fundo: bg, folha: mix('#17181d', c, .06), y: ate(d, bg, 4.5), soft: '#b9bcc4', ra: '14px', letra: 'system-ui,sans-serif' }; } },
    claro: { nome: 'Light', monta: (c, d) => { const bg = mix('#ffffff', c, .06); return { v1: '#ffffff', v2: '#ffffff', v3: mix('#ffffff', c, .2), v4: mix('#8a8a8a', c, .2), campo: '#ffffff', t: mix('#15161a', c, .1), esquema: 'light', bg, fundo: bg, folha: bg, y: ate(c, bg, 4.5), soft: mix('#55575e', c, .12), ra: '18px', letra: 'system-ui,sans-serif' }; } },
    cheio: { nome: 'Bold', monta: (c, d) => { let bg = escuro(c, .1); while (contraste('#ffffff', bg) < 7) bg = mix(bg, '#000000', .06); const y = ate(contraste(d, bg) < 1.6 ? '#ffffff' : d, bg, 3.5); return { ...vidro, v1: '#00000038', v2: '#00000038', v3: '#ffffff40', bg, fundo: bg, folha: mix(bg, '#000000', .22), y, soft: mix(bg, '#ffffff', .85), ra: '8px' }; } },
    linha: { nome: 'Fine', monta: (c, d) => { const bg = '#fbfbf9'; return { v1: '#fbfbf9', v2: '#fbfbf9', v3: mix('#cfd2d0', c, .12), v4: mix('#8d9290', c, .2), campo: '#ffffff', t: mix('#121415', c, .08), esquema: 'light', bg, fundo: bg, folha: bg, y: ate(escuro(c, .15), bg, 5), soft: mix('#565b5c', c, .1), ra: '4px', letra: 'ui-serif,"New York",Georgia,"Noto Naskh Arabic",serif' }; } },
    seda: { nome: 'Silk', monta: (c, d) => { let a = mix(escuro(c, .45), '#101418', .3), b = mix(escuro(c, .78), '#101418', .4); while (contraste('#ffffff', a) < 9) a = mix(a, '#000000', .08); return { ...vidro, v1: '#ffffff12', v2: '#ffffff1a', v3: '#ffffff26', bg: a, fundo: `linear-gradient(165deg,${a},${b})`, folha: mix(a, '#000000', .25), y: mix(ate(d, a, 4.5), '#ffffff', .25), soft: mix(a, '#ffffff', .8), ra: '26px' }; } },
    pedra: { nome: 'Stone', monta: (c, d) => { const bg = mix('#e9e6e0', c, .05); return { v1: '#fdfcfa', v2: '#f4f2ee', v3: mix('#d3cfc7', c, .08), v4: mix('#8f8b83', c, .15), campo: '#ffffff', t: mix('#1d1c1a', c, .08), esquema: 'light', bg, fundo: bg, folha: mix('#f4f2ee', c, .02), y: mix('#24272a', c, .22), soft: mix('#524f49', c, .1), ra: '12px' }; } },
    doce: { nome: 'Round', monta: (c, d) => { const bg = mix('#ffffff', c, .17); return { v1: '#ffffffd9', v2: mix('#ffffff', c, .09), v3: mix('#ffffff', c, .24), v4: mix('#8a8a8a', c, .3), campo: '#ffffff', t: mix('#17181b', c, .16), esquema: 'light', bg, fundo: bg, folha: mix('#ffffff', c, .08), y: ate(c, bg, 4.5), soft: ate(mix('#4b4d54', c, .2), bg, 5), ra: '28px', letra: 'ui-rounded,"SF Pro Rounded",Nunito,system-ui,sans-serif' }; } }
  };
  function cores(img) {
    const n = 96, cv = document.createElement('canvas'); cv.width = cv.height = n; const x = cv.getContext('2d', { willReadFrequently: true }); x.drawImage(img, 0, 0, n, n);
    const p = x.getImageData(0, 0, n, n).data, m = {};
    for (let i = 0; i < p.length; i += 4) {
      if (p[i + 3] < 128) continue; const c = [p[i], p[i + 1], p[i + 2]], hi = Math.max(...c), lo = Math.min(...c), s = hi - lo; if (s < 50) continue;
      const h = hi === c[0] ? ((c[1] - c[2]) / s + 6) % 6 : hi === c[1] ? (c[2] - c[0]) / s + 2 : (c[0] - c[1]) / s + 4, k = Math.round(h * 2) % 12;
      const b = m[k] ||= { k, peso: 0, forte: 0, soma: [0, 0, 0] }, w = s / 255, f = w ** 5; b.peso += w; b.forte += f; c.forEach((v, j) => b.soma[j] += v * f); // a média puxa para o tom mais vivo
    }
    const l = Object.values(m).sort((a, b) => b.peso - a.peso).filter((b, i, t) => b.peso > t[0].peso * .15), r = [];
    for (const b of l) if (r.every(o => Math.min(Math.abs(o.k - b.k), 12 - Math.abs(o.k - b.k)) > 1)) r.push(b);
    return r.slice(0, 4).map(b => hex(b.soma.map(v => v / b.forte)));
  }
  const variaveis = ({ cor, destaque, modelo }) => { const v = (MODELOS[modelo] || MODELOS.vidro).monta(cor, destaque || cor); return { ...v, ony: sobre(v.y) }; };
  const aplicar = (marca, el = document.documentElement) => { const v = variaveis(marca); for (const [k, x] of Object.entries(v)) el.style.setProperty('--' + k, x); el.style.colorScheme = v.esquema; return v; };
  return { MODELOS, cores, variaveis, aplicar, contraste };
})();
if (typeof module !== 'undefined') module.exports = Tema;
else {
  const q = new URLSearchParams(location.search).get('demo');
  if (q !== null && !window.claude) try {
    Object.assign(LOJA, JSON.parse(localStorage.getItem('demo-loja') || '{}'), { chave: 'demo-driver-v1' });
    if (q === 'previa') { const a = Date.now(), o = { turno: 't', criada: a, estado: 'aberta', recebido: 0, telefone: '' };
      LOJA.previa = { t: { id: 't', inicio: a - 95 * 6e4, porHora: LOJA.porHora, porOrdem: LOJA.porOrdem }, a: { ...o, id: 'a', tipo: 'loja', numero: '12', endereco: '10 Example Street, Weymouth', cobrar: 1450 }, b: { ...o, id: 'b', tipo: 'loja', numero: '11', endereco: '', cobrar: 1200, recebido: 1200, estado: 'entregue', entregue: a - 2e6 } }; }
  } catch {}
  if (LOJA.marca) Tema.aplicar(LOJA.marca);
  if (LOJA.chave) document.title = LOJA.nome;
}
