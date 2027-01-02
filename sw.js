// SOLIS v1.9 — service worker autodestrutivo.
// O SW antigo (cache-first nos assets) prendia o iPhone em index/assets
// velhos e o cache HTTP de 600s do GitHub Pages atrasava a troca de versão,
// fazendo o carregador cair na tela "Escolher os ZIPs" mesmo com todos os
// arquivos no servidor. Este SW só existe para limpar os caches antigos,
// se desregistrar e recarregar as abas uma vez. Sem handler de fetch:
// depois dele, o jogo carrega direto da rede, sem SW no caminho.
self.addEventListener('install', (event) => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    try {
      const keys = await caches.keys();
      await Promise.all(keys.map((k) => caches.delete(k)));
    } catch (_) {}
    try { await self.registration.unregister(); } catch (_) {}
    try {
      const clients = await self.clients.matchAll({ type: 'window' });
      for (const client of clients) {
        // Recarrega já sem SW e sem cache velho. O ?v=19 fura o cache
        // HTTP do index; o loader ignora o parâmetro.
        try { await client.navigate(client.url.split('?')[0] + '?v=19'); } catch (_) {}
      }
    } catch (_) {}
  })());
});
