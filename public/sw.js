self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", () => {
  // Estratégia mínima: deixar o navegador lidar com a rede.
  // Para cache offline do shell, usar Workbox ou next-pwa em uma evolução.
});