// Leitura da foto no próprio telefone: a imagem não sai do aparelho.
// Dois passos: um modelo acha as linhas de texto, outro lê cada linha. Se o telefone não aguentar, entra o leitor antigo.
{
  const u = p => new URL(p, location.href).href, script = p => new Promise((ok, no) => { const s = document.createElement('script'); s.src = p; s.onload = ok; s.onerror = no; document.head.append(s); });
  const tela = (w, h) => Object.assign(document.createElement('canvas'), { width: w, height: h }), pincel = c => c.getContext('2d', { willReadFrequently: true });
  let motor = null, velho = null;
  const carregar = () => motor ||= (async () => {
    if (!window.ort) await script('ocr/ort.wasm.min.js');
    ort.env.wasm.numThreads = 1; ort.env.wasm.wasmPaths = { wasm: u('ocr/ort-wasm-simd-threaded.wasm'), mjs: u('ocr/ort-wasm-simd-threaded.mjs') };
    const abrir = f => ort.InferenceSession.create(u('ocr/' + f), { executionProviders: ['wasm'] });
    const letras = [...(await (await fetch('ocr/letras.txt')).text())]; return { acha: await abrir('acha.onnx'), le: await abrir('le.onnx'), letras };
  })().catch(e => { motor = null; throw e; });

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
  async function lerLinha(m, im, r, giro) {
    const h = 48, w = Math.max(48, Math.min(1600, Math.round(r.w * h / r.h))), c = tela(w, h), x = pincel(c); x.imageSmoothingQuality = 'high';
    x.translate(w / 2, h / 2); x.scale(w / r.w, h / r.h); x.rotate(-r.g - giro); x.translate(-r.x, -r.y); x.drawImage(im, 0, 0);
    const o = await roda(m.le, planos(c, [.5, .5, .5], [.5, .5, .5])), [, T, N] = o.dims, d = o.data; let s = '', antes = 0, soma = 0, n = 0;
    for (let t = 0; t < T; t++) { let b = 0, v = -1; for (let k = 0; k < N; k++) if (d[t * N + k] > v) { v = d[t * N + k]; b = k; } if (b && b !== antes) { s += m.letras[b - 1]; soma += v; n++; } antes = b; }
    return { s: s.trim(), c: n ? soma / n : 0 };
  }
  async function texto(m, im, lado) {
    const l = await achar(m, im, lado); if (!l.length) return '';
    // Etiqueta deitada ou de cabeça para baixo: as linhas mais compridas dizem para que lado se lê.
    const gr = [...l].sort((a, b) => b.w / b.h - a.w / a.h).slice(0, 5), ang = gr.map(r => r.g).sort((a, b) => a - b)[gr.length >> 1];
    for (const r of l) { let g = r.g - ang; while (g > Math.PI / 2) { g -= Math.PI; r.g -= Math.PI; } while (g < -Math.PI / 2) { g += Math.PI; r.g += Math.PI; } if (Math.abs(g) > Math.PI / 4) { r.g += g > 0 ? -Math.PI / 2 : Math.PI / 2; [r.w, r.h] = [r.h, r.w]; } }
    let a = 0, b = 0; for (const r of gr) { a += (await lerLinha(m, im, r, 0)).c; b += (await lerLinha(m, im, r, Math.PI)).c; }
    const giro = b > a ? Math.PI : 0, cs = Math.cos(ang + giro), sn = Math.sin(ang + giro), v = [];
    for (const r of l) { const { s, c } = await lerLinha(m, im, r, giro); if (s && c > .5) v.push({ s, h: r.h, w: r.w, x: r.x * cs + r.y * sn, y: r.y * cs - r.x * sn }); }
    // Pedaços na mesma altura formam uma linha.
    v.sort((p, q) => p.y - q.y); const f = []; for (const p of v) { const u = f.find(z => Math.abs(z.y - p.y) < Math.min(z.h, p.h) * .45); u ? u.p.push(p) : f.push({ y: p.y, h: p.h, p: [p] }); }
    return f.map(z => z.p.sort((p, q) => p.x - q.x).map(p => p.s).join(' ')).join('\n');
  }
  const nota = o => (o.endereco ? 2 : 0) + (o.cepCerto ? 3 : 0) + (/^\d/.test(o.endereco) ? 3 : 0) + (o.telefone ? 1 : 0) + (o.cobrar || o.tipo === 'plataforma' ? 1 : 0);
  async function novo(im, loja) {
    const m = await carregar(); let melhor = null;
    for (const lado of [960, 1536]) { const t = await texto(m, im, lado), o = { ...analisarEtiqueta(t, loja), texto: t }; if (!melhor || nota(o) > nota(melhor)) melhor = o; if (nota(o) >= 9) break; }
    return melhor;
  }
  // O leitor antigo, mais fraco: só quando o novo não abre neste telefone.
  async function antigo(im, loja) {
    velho ||= (async () => { if (!window.Tesseract) await script('ocr/tesseract.min.js'); return Tesseract.createWorker('eng', 1, { workerPath: u('ocr/worker.min.js'), corePath: u('ocr'), langPath: u('ocr'), workerBlobURL: false }); })().catch(e => { velho = null; throw e; });
    const w = await velho; let melhor = null;
    for (const modo of ['6', '4', '11']) { await w.setParameters({ tessedit_pageseg_mode: modo, preserve_interword_spaces: '1' }); const o = analisarEtiqueta((await w.recognize(im)).data.text, loja); if (!melhor || nota(o) > nota(melhor)) melhor = o; if (nota(o) >= 9) break; }
    return melhor;
  }
  window.LeitorLocal = { local: true, preparar: () => carregar().then(() => true, () => false), antigo, async ler(f, loja) {
    const bm = await createImageBitmap(f), k = Math.min(1, 2400 / Math.max(bm.width, bm.height)), im = tela(Math.round(bm.width * k), Math.round(bm.height * k)); const x = pincel(im); x.imageSmoothingQuality = 'high'; x.drawImage(bm, 0, 0, im.width, im.height); bm.close?.();
    let o; try { o = await novo(im, loja); } catch { o = { ...await antigo(im, loja), cepCerto: false }; } if (o) o.fraca = !o.cepCerto; im.width = im.height = 0; delete o?.texto; return o;
  }, async cru(f, loja) { const bm = await createImageBitmap(f), im = tela(bm.width, bm.height); pincel(im).drawImage(bm, 0, 0); return novo(im, loja); } };
}
