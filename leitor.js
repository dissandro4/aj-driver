// Leitura da foto no próprio telefone: a imagem não sai do aparelho.
{
  let motor = null;
  const carregar = () => motor ||= (async () => {
    if (!window.Tesseract) await new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'ocr/tesseract.min.js'; s.onload = ok; s.onerror = no; document.head.append(s); });
    const u = p => new URL(p, location.href).href;
    const w = await Tesseract.createWorker('eng', 1, { workerPath: u('ocr/worker.min.js'), corePath: u('ocr'), langPath: u('ocr'), workerBlobURL: false });
    await w.setParameters({ tessedit_pageseg_mode: '6', preserve_interword_spaces: '1' }); return w;
  })().catch(e => { motor = null; throw e; });
  window.LeitorLocal = { local: true, async ler(f, loja) {
    const w = await carregar(), im = await createImageBitmap(f), k = Math.min(2, 2000 / Math.max(im.width, im.height)), c = document.createElement('canvas');
    c.width = im.width * k; c.height = im.height * k; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(im, 0, 0, c.width, c.height);
    const d = x.getImageData(0, 0, c.width, c.height), p = d.data; for (let i = 0; i < p.length; i += 4) p[i] = p[i + 1] = p[i + 2] = p[i] * .3 + p[i + 1] * .59 + p[i + 2] * .11; x.putImageData(d, 0, 0);
    let melhor = null;
    for (const modo of ['6', '4', '11']) { await w.setParameters({ tessedit_pageseg_mode: modo }); const o = analisarEtiqueta((await w.recognize(c)).data.text, loja);
      const nota = (o.endereco ? 2 : 0) + (/^\d/.test(o.endereco) ? 3 : 0) + (o.telefone ? 1 : 0) + (o.cobrar || o.tipo === 'plataforma' ? 1 : 0);
      if (!melhor || nota > melhor.nota) melhor = { ...o, nota }; if (nota >= 7) break; }
    return melhor;
  } };
}
