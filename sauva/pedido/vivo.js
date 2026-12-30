// Cardápio vivo: lê no quadro as mudanças que o dono confirmou, antes de desenhar a página. Só entra se cardapio.js tiver vivo: { url, id }.
// Servidor fora do ar ou lento: abre com o último que este aparelho viu, ou com o cardápio original. A loja nunca fica fechada por isso.
window.Vivo = (() => {
  const L = LOJA_P, { url, id } = L.vivo, CH = 'vivo:' + L.id, le = () => { try { return JSON.parse(localStorage.getItem(CH)) || null; } catch { return null; } }, guarda = x => { try { localStorage.setItem(CH, JSON.stringify(x)); } catch {} };
  let visto = le() || { v: 0, mudas: {} };
  const busca = async (ms = 4000) => { const c = new AbortController(), t = setTimeout(() => c.abort(), ms); try { const r = await fetch(`${url}/m/${id}`, { signal: c.signal, cache: 'no-cache' }); if (!r.ok) return null; const j = await r.json(); return Number.isInteger(j?.v) && j.mudas && typeof j.mudas === 'object' ? j : null; } catch { return null; } finally { clearTimeout(t); } };
  // devolve true se algo mudou desde a última vez
  const olha = async ms => { const j = await busca(ms); if (!j || j.v === visto.v) return false; visto = j; guarda(j); return true; };
  const passe = async seg => (await Ligacao.chaves(seg)).passe;
  // o dono grava uma mudança; se outro aparelho gravou antes, junta por cima do que já está lá e tenta de novo
  const grava = async (seg, m) => { const p = await passe(seg); let base = await busca(); if (!base) return false; for (let i = 0; i < 4; i++) { let r; try { r = await fetch(`${url}/m/${id}`, { method: 'PUT', headers: { authorization: 'Bearer ' + p, 'content-type': 'application/json' }, body: JSON.stringify({ v: base.v, mudas: Ajudante.junta(base.mudas, m) }) }); } catch { return false; } if (r.status === 409) { base = await r.json(); continue; } if (!r.ok) return false; visto = await r.json(); guarda(visto); return true; } return false; };
  const original = JSON.stringify({ c: L.cardapio, g: L.grupos }), aplica = () => { const o = JSON.parse(original); L.cardapio = o.c; L.grupos = o.g; Ajudante.aplica(L, visto.mudas); };
  const pronto = olha(1500).then(aplica, aplica); return { pronto, olha, aplica, grava };
})();
Vivo.pronto.then(() => { const s = document.createElement('script'); s.src = 'pedido.js'; document.body.append(s); });
