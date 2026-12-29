// Leitura da foto no próprio telefone: a imagem não sai do aparelho.
// Dois passos: um modelo acha as linhas de texto, outro lê cada linha. Se o telefone não aguentar, entra o leitor antigo.
{
  const OCR = (typeof LOJA !== 'undefined' && LOJA.ocr) || 'ocr/';
  const u = p => new URL(p, location.href).href, script = p => new Promise((ok, no) => { const s = document.createElement('script'); s.src = p; s.onload = ok; s.onerror = no; document.head.append(s); });
  const tela = (w, h) => Object.assign(document.createElement('canvas'), { width: w, height: h }), pincel = c => c.getContext('2d', { willReadFrequently: true });
  let motor = null, velho = null, estado = 'baixa', falha = '';
  const carregar = () => motor ||= (async () => {
    if (!window.ort) await script(OCR + 'ort.wasm.min.js');
    ort.env.wasm.numThreads = 1; ort.env.wasm.wasmPaths = { wasm: u(OCR + 'ort-wasm-simd-threaded.wasm'), mjs: u(OCR + 'ort-wasm-simd-threaded.mjs') };
    const abrir = f => ort.InferenceSession.create(u(OCR + f), { executionProviders: ['wasm'] });
    const letras = [...(await (await fetch(OCR + 'letras.txt')).text())]; return { acha: await abrir('acha.onnx'), le: await abrir('le.onnx'), letras };
  })().then(m => { estado = 'pronto'; return m; }, e => { motor = null; estado = 'falhou'; falha = String(e?.message || e).slice(0, 90); throw e; });

  // Imagem para o modelo: três planos, azul primeiro.
  function planos(c, media, desvio) {
    const { width: w, height: h } = c, p = pincel(c).getImageData(0, 0, w, h).data, n = w * h, t = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) for (let k = 0; k < 3; k++) t[i + k * n] = (p[i * 4 + 2 - k] / 255 - media[k]) / desvio[k];
    return new ort.Tensor('float32', t, [1, 3, h, w]);
  }
  const roda = async (s, t) => { const r = await s.run({ [s.inputNames[0]]: t }); return r[s.outputNames[0]]; };

  // Menor retângulo inclinado em volta dos pontos de uma linha.
  function caixa(ps) {
    ps.sort((a, b) => a[0] - b[0] || a[1] - b[1]); const vira = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
    const meio = l => { const r = []; for (const p of l) { while (r.length > 1 && vira(r[r.length - 2], r[r.length - 1], p) <= 0) r.pop(); r.push(p); } r.pop(); return r; };
    const f = [...meio(ps), ...meio([...ps].reverse())]; let m = null;
    f.forEach((a, i) => {
      const b = f[(i + 1) % f.length], g = Math.atan2(b[1] - a[1], b[0] - a[0]), c = Math.cos(g), s = Math.sin(g); let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
      for (const p of f) { const x = p[0] * c + p[1] * s, y = p[1] * c - p[0] * s; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
      const w = x1 - x0, h = y1 - y0; if (!m || w * h < m.w * m.h) { const x = (x0 + x1) / 2, y = (y0 + y1) / 2; m = { x: x * c - y * s, y: x * s + y * c, w, h, g }; }
    });
    if (m && m.w < m.h) m = { ...m, w: m.h, h: m.w, g: m.g + Math.PI / 2 }; if (m) { while (m.g > Math.PI / 2) m.g -= Math.PI; while (m.g <= -Math.PI / 2) m.g += Math.PI; } return m;
  }
  async function achar(m, im, lado) {
    const k = Math.min(1, lado / Math.max(im.width, im.height)), w = Math.max(32, Math.round(im.width * k / 32) * 32), h = Math.max(32, Math.round(im.height * k / 32) * 32), c = tela(w, h); pincel(c).drawImage(im, 0, 0, w, h);
    const o = await roda(m.acha, planos(c, [.485, .456, .406], [.229, .224, .225])), d = o.data, visto = new Uint8Array(w * h), l = [], sx = im.width / w, sy = im.height / h;
    for (let i = 0; i < d.length; i++) {
      if (visto[i] || d[i] < .3) continue; const pilha = [i], borda = []; visto[i] = 1; let soma = 0, n = 0;
      while (pilha.length) { const j = pilha.pop(), x = j % w, y = (j - x) / w; soma += d[j]; n++; let b = false;
        for (const [a, e] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const X = x + a, Y = y + e, q = Y * w + X; if (X < 0 || Y < 0 || X >= w || Y >= h || d[q] < .3) { b = true; continue; } if (!visto[q]) { visto[q] = 1; pilha.push(q); } }
        if (b) borda.push([x * sx, y * sy]); }
      if (n < 12 || soma / n < .5) continue; const r = caixa(borda); if (!r) continue; r.w += sx; r.h += sy;
      const e = r.w * r.h * 1.7 / (2 * (r.w + r.h)); r.w += 2 * e; r.h += 2 * e; if (r.h > 6) l.push(r); // o modelo marca só o miolo da linha
    }
    return l;
  }
  // Biblioteca de confusões: para cada algarismo lido, as letras com que ele se confunde e quanto de dúvida já pede aviso.
  // Tirada de 1,6 milhão de letras inventadas em 25 famílias de letra (metade escolhe, metade confere). Sem par na lista: 2%.
  const PARECIDAS = '0123456789ABDGIOSZTQLlo';
  const CONFUNDE = { 0: '1.03 2.03 3.004 4.001 5.0005 6.03 7.03 9.01 D.0003 G.01 O.01 o.01', 1: '0.01 2.002 3.01 4.03 5.002 6.01 7.01 8.03 A.03 D.001 I.01 L.01 T.03 l.03', 2: '0.01 1.03 3.001 7.01 8.0003 9.01 Z.004 l.01', 3: '0.002 1.03 2.03 5.03 7.03 8.0003 9.002 G.0003 o.0003', 4: '0.03 1.002 2.01 5.01 6.03 8.01 9.03 A.03', 5: '1.03 2.03 3.004 4.0003 6.001 7.03 8.03 9.01 B.0003 S.03', 6: '0.002 1.01 2.03 3.03 4.03 5.03 8.004 9.004 G.03 O.0003', 7: '1.03 2.01 3.03 T.03 Z.03', 8: '0.0003 2.01 3.03 4.01 5.01 6.0005 9.004 A.0003 B.0003 S.03', 9: '0.004 1.03 2.03 3.01 4.01 5.03 6.0003 7.03 8.004 D.0003 O.01' };
  for (const k in CONFUNDE) CONFUNDE[k] = Object.fromEntries(CONFUNDE[k].split(' ').map(x => [x[0], +x.slice(1)]));
  const duvidosa = ([l, v, o, c]) => /\d/.test(l) ? v < .9 || o > (CONFUNDE[l]?.[c] ?? .02) : l === 'B' && c === '8' && o > .004;
  async function lerLinha(m, im, r, giro) {
    const h = 48, w = Math.max(48, Math.min(1600, Math.round(r.w * h / r.h))), c = tela(w, h), x = pincel(c); x.imageSmoothingQuality = 'high';
    x.translate(w / 2, h / 2); x.scale(w / r.w, h / r.h); x.rotate(-r.g - giro); x.translate(-r.x, -r.y); x.drawImage(im, 0, 0);
    const o = await roda(m.le, planos(c, [.5, .5, .5], [.5, .5, .5])), [, T, N] = o.dims, d = o.data; let s = '', antes = 0, soma = 0, n = 0; const q = [], rivais = [...PARECIDAS].map(c => [c, m.letras.indexOf(c) + 1]);
    for (let t = 0; t < T; t++) { let b = 0, v = -1; for (let k = 0; k < N; k++) if (d[t * N + k] > v) { v = d[t * N + k]; b = k; } if (b && b !== antes) { s += m.letras[b - 1]; soma += v; n++; q.push([m.letras[b - 1], v, 0, '']); } if (b) { const u = q[q.length - 1]; for (const [c, k] of rivais) if (k !== b && d[t * N + k] > u[2]) { u[2] = d[t * N + k]; u[3] = c; } } antes = b; }
    return { s: s.trim(), c: n ? soma / n : 0, q };
  }
  async function texto(m, im, lado) {
    const l = await achar(m, im, lado); if (!l.length) return { t: '', f: [] };
    // Etiqueta deitada ou de cabeça para baixo: as linhas mais compridas dizem para que lado se lê.
    const gr = [...l].sort((a, b) => b.w / b.h - a.w / a.h).slice(0, 5), ang = gr.map(r => r.g).sort((a, b) => a - b)[gr.length >> 1];
    for (const r of l) { let g = r.g - ang; while (g > Math.PI / 2) { g -= Math.PI; r.g -= Math.PI; } while (g < -Math.PI / 2) { g += Math.PI; r.g += Math.PI; } if (Math.abs(g) > Math.PI / 4) { r.g += g > 0 ? -Math.PI / 2 : Math.PI / 2; [r.w, r.h] = [r.h, r.w]; } }
    let a = 0, b = 0; for (const r of gr) { a += (await lerLinha(m, im, r, 0)).c; b += (await lerLinha(m, im, r, Math.PI)).c; }
    const giro = b > a ? Math.PI : 0, cs = Math.cos(ang + giro), sn = Math.sin(ang + giro), v = [];
    for (const r of l) { const { s, c, q } = await lerLinha(m, im, r, giro); if (s && c > .5) v.push({ s, q, r, h: r.h, w: r.w, x: r.x * cs + r.y * sn, y: r.y * cs - r.x * sn }); }
    // Pedaços na mesma altura formam uma linha.
    v.sort((p, q) => p.y - q.y); const f = []; for (const p of v) { const u = f.find(z => Math.abs(z.y - p.y) < Math.min(z.h, p.h) * .45); u ? u.p.push(p) : f.push({ y: p.y, h: p.h, p: [p] }); }
    for (const z of f) z.s = z.p.sort((p, q) => p.x - q.x).map(p => p.s).join(' ');
    return { t: f.map(z => z.s).join('\n'), f, giro, ang: ang + giro };
  }
  const nota = o => (o.endereco ? 2 : 0) + (o.cepCerto ? 3 : 0) + (/^\d/.test(o.endereco) ? 3 : 0) + (o.telefone ? 1 : 0) + (o.cobrar || o.tipo === 'plataforma' ? 1 : 0), so = s => String(s).toUpperCase().replace(/[^A-Z0-9]/g, '');
  // Tira sombra e escuro: cada ponto é comparado com a luz em volta dele.
  function realcar(im) {
    const c = tela(im.width, im.height), x = pincel(c), p = tela(Math.ceil(im.width / 48), Math.ceil(im.height / 48)), l = tela(im.width, im.height), y = pincel(l); pincel(p).drawImage(im, 0, 0, p.width, p.height); y.imageSmoothingQuality = 'high'; y.drawImage(p, 0, 0, im.width, im.height);
    x.drawImage(im, 0, 0); const d = x.getImageData(0, 0, im.width, im.height), e = d.data, g = y.getImageData(0, 0, im.width, im.height).data, z = (a, i) => a[i] * .3 + a[i + 1] * .59 + a[i + 2] * .11;
    for (let i = 0; i < e.length; i += 4) { const v = Math.max(0, Math.min(255, 205 + (z(e, i) / Math.max(6, z(g, i)) - 1) * 330)); e[i] = e[i + 1] = e[i + 2] = v; } x.putImageData(d, 0, 0); l.width = p.width = 0; return c;
  }
  // Pedaço da foto com o endereço, já direito, para comparar com o que foi lido. Fica só na memória.
  function recortar(im, r, o) {
    const e = so(o.endereco), k = r.f.map((z, i) => [so(z.s), i]).filter(([s, i]) => s.length > 2 && (e.includes(s) || /^\d/.test(o.endereco) && s.startsWith(e.slice(0, 6)))).map(x => x[1]), g = r.ang || 0, cs = Math.cos(g), sn = Math.sin(g); let x0, x1, y0, y1;
    if (e && k.length) { const ls = r.f.slice(Math.min(...k), Math.max(...k) + 1), ps = ls.flatMap(z => z.p), h = Math.max(...ps.map(p => p.h)); x0 = Math.min(...ps.map(p => p.x - p.w / 2)) - h; x1 = Math.max(...ps.map(p => p.x + p.w / 2)) + h; y0 = Math.min(...ps.map(p => p.y)) - h * 1.1; y1 = Math.max(...ps.map(p => p.y)) + h * 1.3; }
    else { const q = [[0, 0], [im.width, 0], [0, im.height], [im.width, im.height]].map(([x, y]) => [x * cs + y * sn, y * cs - x * sn]); x0 = Math.min(...q.map(p => p[0])); x1 = Math.max(...q.map(p => p[0])); y0 = Math.min(...q.map(p => p[1])); y1 = Math.max(...q.map(p => p[1])); }
    const z = Math.min(1.5, 900 / (x1 - x0), 1200 / (y1 - y0)), c = tela(Math.round((x1 - x0) * z), Math.round((y1 - y0) * z)), x = pincel(c); x.scale(z, z); x.translate(-x0, -y0); x.rotate(-g); x.drawImage(im, 0, 0);
    // Foto escura: clareia o pedaço para a pessoa conseguir ler.
    const d = x.getImageData(0, 0, c.width, c.height), v = []; for (let i = 0; i < d.data.length; i += 404) v.push(d.data[i + 1]); v.sort((a, b) => a - b); const lo = v[v.length * .02 | 0], hi = Math.max(lo + 20, v[v.length * .97 | 0]), m = Math.min(5, 235 / hi); if (m > 1.1) { const q = Math.min(lo * .6, 30); for (let i = 0; i < d.data.length; i += 4) for (let j = 0; j < 3; j++) d.data[i + j] = (d.data[i + j] - q) * 235 / (hi - q); x.putImageData(d, 0, 0); }
    return c.toDataURL('image/jpeg', .8);
  }
  // Número da casa com um algarismo hesitante (B ou 8, por exemplo) ou comprido demais: a pessoa confere.
  function hesita(r, e) {
    if (/(^|, )\d{4,}/.test(e)) return true; const k = so(e);
    return r.f.some(z => { const s = so(z.s); return s.length && (k.includes(s) || s.length > 6 && s.includes(k.slice(0, 6))) && z.p.some(p => p.q.some(duvidosa)); });
  }
  // Só confia no endereço quando duas leituras dizem o mesmo e o código postal existe.
  async function novo(im, loja) {
    const m = await carregar(), votos = {}; let melhor = null, claro = null, tel = '', voltas = 0;
    for (const [lado, luz] of [[960], [1536], [1280, 1]]) {
      const base = luz ? claro = realcar(im) : im, r = await texto(m, base, lado), o = analisarEtiqueta(r.t, loja), e = so(o.endereco), novas = [o];
      if (e) { // lê outra vez as linhas do endereço, com um recorte um pouco diferente
        const t = []; for (const z of r.f) { if (so(z.s).length > 2 && e.includes(so(z.s)) || /\b[A-Z]{1,2}\d/i.test(z.s)) { const n = []; for (const p of z.p) n.push((await lerLinha(m, base, { ...p.r, h: p.r.h * 1.16, w: p.r.w * 1.03 }, r.giro)).s); t.push(n.join(' ')); } else t.push(z.s); }
        novas.push(analisarEtiqueta(t.join('\n'), loja));
      }
      novas.forEach(n => { tel ||= n.telefone; const k = so(n.endereco); if (k && n.cepCerto) votos[k] = (votos[k] || 0) + 1; if (!melhor || nota(n) > nota(melhor.o)) melhor = { o: n, r }; });
      const certo = novas.find(n => votos[so(n.endereco)] > 1); if (certo) { melhor = { o: { ...melhor.o, endereco: certo.endereco, cepCerto: true }, r: so(melhor.o.endereco) === so(certo.endereco) ? melhor.r : r, ok: true }; if (/^\d|\d+[A-Z]?\b.*,/i.test(certo.endereco) && (tel || voltas++)) break; }
    }
    const o = { ...melhor.o, telefone: melhor.o.telefone || tel, certo: !!melhor.ok && !hesita(melhor.r, melhor.o.endereco), recorte: recortar(im, melhor.r, melhor.o), texto: melhor.r.t }; if (claro) claro.width = 0; return o;
  }
  // Código QR na etiqueta. O da Sauva traz o pedido inteiro, sem nada para adivinhar; o de outro sistema serve para conferir o código postal.
  let qr = null;
  async function codigo(im) {
    await (qr ||= script(OCR + 'jsqr.js').catch(e => { qr = null; throw e; }));
    for (const lado of [1000, 1700]) { const k = Math.min(1, lado / Math.max(im.width, im.height)), c = tela(Math.round(im.width * k), Math.round(im.height * k)), x = pincel(c); x.drawImage(im, 0, 0, c.width, c.height); const r = jsQR(x.getImageData(0, 0, c.width, c.height).data, c.width, c.height, { inversionAttempts: 'dontInvert' }); c.width = 0; if (r?.data) return r.data; if (k === 1) break; }
    return '';
  }
  // O leitor antigo, mais fraco: só quando o novo não abre neste telefone.
  async function antigo(im, loja) {
    velho ||= (async () => { if (!window.Tesseract) await script(OCR + 'tesseract.min.js'); return Tesseract.createWorker('eng', 1, { workerPath: u(OCR + 'worker.min.js'), corePath: u(OCR.slice(0, -1)), langPath: u(OCR.slice(0, -1)), workerBlobURL: false }); })().catch(e => { velho = null; throw e; });
    const w = await velho; let melhor = null;
    for (const modo of ['6', '4', '11']) { await w.setParameters({ tessedit_pageseg_mode: modo, preserve_interword_spaces: '1' }); const o = analisarEtiqueta((await w.recognize(im)).data.text, loja); if (!melhor || nota(o) > nota(melhor)) melhor = o; if (nota(o) >= 9) break; }
    return melhor;
  }
  window.LeitorLocal = { local: true, get estado() { return estado; }, get falha() { return falha; }, preparar: () => carregar().then(m => { codigo(tela(40, 40)).catch(() => {}); return m; }).then(() => true, () => false), antigo, async ler(f, loja) {
    const bm = await createImageBitmap(f), k = Math.min(1, 2400 / Math.max(bm.width, bm.height)), im = tela(Math.round(bm.width * k), Math.round(bm.height * k)); const x = pincel(im); x.imageSmoothingQuality = 'high'; x.drawImage(bm, 0, 0, im.width, im.height); bm.close?.();
    const q = await codigo(im).catch(() => ''), so1 = pedidoDoCodigo(q); if (so1) { im.width = im.height = 0; return so1; }
    let o; try { o = await novo(im, loja); } catch (e) { falha ||= String(e?.message || e).slice(0, 90); o = { ...await antigo(im, loja), recorte: recortar(im, { f: [] }, {}) }; } if (o) o.fraca = !o.certo || cepDiferente(q, o.endereco, loja); im.width = im.height = 0; if (o) { delete o.texto; delete o.certo; } return o;
  }, async cru(f, loja) { const bm = await createImageBitmap(f), im = tela(bm.width, bm.height); pincel(im).drawImage(bm, 0, 0); return novo(im, loja); } };
}
