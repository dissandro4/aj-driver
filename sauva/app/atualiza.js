// Versão nova entra sozinha: procura ao abrir e ao voltar ao app; só recarrega com nenhuma folha aberta.
if (navigator.serviceWorker) {
  const s = navigator.serviceWorker; let antes = !!s.controller, nova = false;
  const livre = () => !document.querySelector('#sheet.on'), troca = () => { if (nova && livre()) location.reload(); };
  s.addEventListener('controllerchange', () => { if (antes) { nova = true; troca(); } antes = true; });
  s.register('sw.js', { updateViaCache: 'none' }).then(r => { const v = () => r.update().catch(() => {}); document.addEventListener('visibilitychange', () => { if (!document.hidden) { v(); troca(); } }); setInterval(v, 6e5); }, () => {});
  setInterval(troca, 2000);
}
