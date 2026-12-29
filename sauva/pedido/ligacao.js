// Ligação cifrada entre a loja e um entregador, pelo carteiro. Serve aos dois lados: a tela da loja e o app do entregador.
// O segredo nasce no aparelho da loja e passa por um QR na tela. O carteiro só conhece o número da caixa e o passe, nunca a chave.
const Ligacao = (() => {
  const te = new TextEncoder(), b64 = u => btoa(String.fromCharCode(...u)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''), de = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
  const novo = () => b64(crypto.getRandomValues(new Uint8Array(32)));
  async function chaves(seg) {
    const u = de(seg); if (u.length !== 32) throw Error('segredo'); const k = await crypto.subtle.importKey('raw', u, 'HKDF', false, ['deriveBits', 'deriveKey']), p = i => ({ name: 'HKDF', hash: 'SHA-256', salt: te.encode('sauva-ligacao-1'), info: te.encode(i) });
    return { caixa: [...new Uint8Array(await crypto.subtle.deriveBits(p('caixa'), k, 128))].map(b => b.toString(16).padStart(2, '0')).join(''), passe: b64(new Uint8Array(await crypto.subtle.deriveBits(p('passe'), k, 256))), cifra: await crypto.subtle.deriveKey(p('cifra'), k, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']) };
  }
  // Quem mandou (l ou d) e o id entram na conta da cifra: o carteiro não consegue trocar um pelo outro. O enchimento esconde o tamanho.
  async function fecha(k, de_, id, o) { const iv = crypto.getRandomValues(new Uint8Array(12)), t = te.encode(JSON.stringify(o)), n = Math.ceil((t.length + 1) / 512) * 512, u = new Uint8Array(n).fill(32); u.set(t); const c = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv, additionalData: te.encode(de_ + ':' + id) }, k, u)), r = new Uint8Array(12 + c.length); r.set(iv); r.set(c, 12); return b64(r); }
  async function abre(k, de_, id, s) { const u = de(s); return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: u.slice(0, 12), additionalData: te.encode(de_ + ':' + id) }, k, u.slice(12)))); }
  // O código que o entregador lê uma vez: sauva-liga|endereço do carteiro|segredo|nome da loja
  const convite = (url, seg, loja) => ['sauva-liga', url, seg, loja.replace(/\|/g, ' ').slice(0, 60)].join('|');
  const leConvite = s => { const [v, url, seg, loja] = String(s || '').split('|'); return v === 'sauva-liga' && /^(https:\/\/|http:\/\/(localhost|127\.0\.0\.1)[:/])/.test(url) && /^[\w-]{43}$/.test(seg) && loja ? { url: url.replace(/\/$/, ''), seg, loja } : null; };
  const pede = async (metodo, url, seg, loja) => { const k = await chaves(seg); return (await fetch(`${url}/c/${k.caixa}`, { method: metodo, headers: { authorization: 'Bearer ' + k.passe, ...(loja ? { 'x-loja': loja } : {}) } })).status; };
  // Canal: lado 'l' (loja) ou 'd' (entregador). fila = { ler(), por(id, objeto), tirar(id) } guarda o que ainda não saiu, para sobreviver a queda e a fechar a tela.
  // aoReceber(objeto, id) tem de guardar antes de voltar: só depois disso o carteiro apaga. Pode chegar repetido; tratar pelo id.
  function canal({ url, seg, lado, fila, aoReceber, aoEstado = () => {} }) {
    let ws, k, morto = false, tent = 0, rel, bate, vivo = 0; const outro = lado === 'l' ? 'd' : 'l', est = { ligado: false, outro: 0 }, diz = x => { Object.assign(est, x); aoEstado({ ...est }); };
    const manda1 = async (id, o) => { if (ws?.readyState === 1 && k) { const w = ws, t = await fecha(k.cifra, lado, id, o); if (w.readyState === 1) w.send(JSON.stringify({ m: id, t })); } };
    async function liga() {
      clearTimeout(rel); if (morto) return; try { k ||= await chaves(seg); } catch { return diz({ ligado: false, erro: 'segredo' }); } if (morto) return; const w = ws = new WebSocket(`${url.replace(/^http/, 'ws')}/c/${k.caixa}?l=${lado}`, ['sauva1', k.passe]);
      w.onopen = async () => { tent = 0; vivo = Date.now(); clearInterval(bate); bate = setInterval(() => { if (Date.now() - vivo > 65e3) return w.close(); try { w.send('p'); } catch {} }, 25e3); diz({ ligado: true }); for (const [id, o] of fila.ler()) await manda1(id, o); };
      w.onmessage = async e => { vivo = Date.now(); if (e.data === 'q') return; let j; try { j = JSON.parse(e.data); } catch { return; } if (j.ok) return fila.tirar(j.ok); if ('on' in j) return diz({ outro: j.on }); if (!j.m) return; let o; try { o = await abre(k.cifra, outro, j.m, j.t); } catch { o = null; } // não abriu: não é nosso, descarta
        try { if (o) await aoReceber(o, j.m); } catch { return; } if (w.readyState === 1) w.send(JSON.stringify({ r: j.m })); };
      w.onclose = e => { clearInterval(bate); if (ws !== w) return; if (e.code === 4001) { morto = true; return diz({ ligado: false, outro: 0, erro: 'fim' }); } // a loja tirou este entregador
        diz({ ligado: false, outro: 0 }); if (!morto) rel = setTimeout(liga, Math.min(3e4, 500 * 2 ** tent++) * (.7 + Math.random() * .6)); };
    }
    const acorda = () => { if (!morto && (!ws || ws.readyState > 1)) { tent = 0; liga(); } }; if (typeof addEventListener === 'function') { addEventListener('online', acorda); if (typeof document !== 'undefined') document.addEventListener('visibilitychange', () => document.hidden || acorda()); }
    liga(); return { mandar(id, o) { fila.por(id, o); return manda1(id, o); }, fim() { morto = true; clearTimeout(rel); clearInterval(bate); ws?.close(); }, estado: () => ({ ...est }) };
  }
  // Lado do entregador: põe uma mensagem na lista { k: { rec, q, fim } }. Repetida ou mais velha não muda nada. Devolve o que aconteceu: 'novo', 'mudou', 'saiu' ou ''.
  function aplica(lista, o) { if (!o || typeof o.k !== 'string' || !Number.isFinite(o.q)) return ''; const v = Object.hasOwn(lista, o.k) ? lista[o.k] : null; if (v && v.q >= o.q) return ''; if (o.tipo === 'cancela') { lista[o.k] = { q: o.q, fim: 1 }; return v && !v.fim ? 'saiu' : ''; } if (o.tipo !== 'pedido' || typeof o.rec !== 'string' || !o.rec.startsWith('sauva1|')) return ''; lista[o.k] = { rec: o.rec, q: o.q }; return v && !v.fim ? 'mudou' : 'novo'; }
  return { aplica, novo, chaves, fecha, abre, convite, leConvite, abrir: (u, s, loja) => pede('POST', u, s, loja), apagar: (u, s) => pede('DELETE', u, s), canal };
})();
if (typeof module !== 'undefined') module.exports = Ligacao;
