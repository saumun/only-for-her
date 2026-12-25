// public/sw.js

// ============================================
// Push event — notification show
// NOTE: Do NOT check Notification.permission here.
// Android Chrome returns undefined for it inside SW.
// ============================================
self.addEventListener("push", (event) => {
  let data = {};
  try {
    data = event.data ? event.data.json() : {};
  } catch {
    data = { title: "Tanbin's Little World", body: event.data?.text() || "" };
  }

  const title = data.title || "Tanbin's Little World";
  const options = {
    body: data.body || "Something new is waiting ♡",
    icon: "/favicon.svg",
    badge: "/favicon.svg",
    tag: data.tag || "tanbin-little-world",
    data: data.url || "/",
    vibrate: [120, 60, 120],
  };

  event.waitUntil(self.registration.showNotification(title, options));
});

// ============================================
// Notification click — open/focus app
// ============================================
self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const targetUrl = event.notification.data || "/";

  event.waitUntil(
    clients
      .matchAll({ type: "window", includeUncontrolled: true })
      .then((list) => {
        for (const client of list) {
          if ("focus" in client) {
            client.focus();
            if ("navigate" in client) {
              client.navigate(targetUrl);
            }
            return;
          }
        }
        if (clients.openWindow) {
          return clients.openWindow(targetUrl);
        }
      })
  );
});

// ============================================
// Activate — claim clients immediately
// ============================================
self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("install", (event) => {
  self.skipWaiting();
  event.waitUntil(Promise.resolve());
});