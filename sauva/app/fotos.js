// Foto da entrega: pequena, só neste telefone, apagada sozinha depois de LOJA.fotoDias.
const Fotos = (() => {
  const abrir = () => new Promise((ok, no) => { const r = indexedDB.open((LOJA.prefixo || 'aj') + '-fotos', 1); r.onupgradeneeded = () => r.result.createObjectStore('f', { keyPath: 'id' }); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
  const fazer = async (modo, f) => { const db = await abrir(); try { return await new Promise((ok, no) => { const t = db.transaction('f', modo), r = f(t.objectStore('f')); t.oncomplete = () => ok(r?.result); t.onerror = t.onabort = () => no(t.error); }); } finally { db.close(); } };
  return {
    async reduzir(arq, max = 100 * 1024) {
      const im = await createImageBitmap(arq); let lado = 900, b;
      for (;;) { const k = Math.min(1, lado / Math.max(im.width, im.height)), c = document.createElement('canvas'); c.width = Math.max(1, im.width * k); c.height = Math.max(1, im.height * k); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
        for (const q of [.6, .45, .3]) { b = await new Promise(r => c.toBlob(r, 'image/jpeg', q)); if (b.size <= max) return b; } lado *= .75; }
    },
    // Guarda bytes e não Blob: o Safari já perdeu Blobs guardados.
    guardar: async (id, blob) => { const dados = await blob.arrayBuffer(); await fazer('readwrite', s => s.put({ id, em: Date.now(), dados })); },
    async ler(id) { const r = await fazer('readonly', s => s.get(id)); return r ? new Blob([r.dados], { type: 'image/jpeg' }) : null; },
    apagar: id => fazer('readwrite', s => s.delete(id)),
    async vencer(dias) { const t = await fazer('readonly', s => s.getAll()) || []; for (const f of t) if (Date.now() - f.em > dias * 864e5) await this.apagar(f.id); }
  };
})();
