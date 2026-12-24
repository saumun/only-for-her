// public/sw.js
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
  };

  event.waitUntil(self.registration.showNotification(title, options));
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil(
    clients.matchAll({ type: "window", includeUncontrolled: true }).then((list) => {
      for (const client of list) {
        if ("focus" in client) return client.focus();
      }
      if (clients.openWindow) return clients.openWindow("/");
    })
  );
});