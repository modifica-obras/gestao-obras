/* a PROCESSO K mudou para /processos-pk/: este service worker antigo desliga-se */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.registration.unregister()));
