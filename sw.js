var C='jarvis-v2';
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(['./','./index.html','./chat.html','./manifest.webmanifest','./icon.svg'])}));self.skipWaiting();});
self.addEventListener('activate',function(e){self.clients.claim();});
self.addEventListener('fetch',function(e){e.respondWith(caches.match(e.request).then(function(r){return r||fetch(e.request).then(function(f){var cp=f.clone();caches.open(C).then(function(c){c.put(e.request,cp)});return f;}).catch(function(){return caches.match('./index.html')});}));});
