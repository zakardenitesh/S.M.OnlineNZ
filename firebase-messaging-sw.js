
importScripts("https://www.gstatic.com/firebasejs/12.19.0/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/12.19.0/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyCNptG-KjGXiZC8m3aRqDRpLUsFczJIhlU",
  authDomain: "sm-online-nz.firebaseapp.com",
  projectId: "sm-online-nz",
  storageBucket: "sm-online-nz.firebasestorage.app",
  messagingSenderId: "926453668307",
  appId: "1:926453668307:web:eea1694724c0c2e73db726"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const title =
    payload.notification?.title ||
    payload.data?.title ||
    "SM.OnlineNZ";

  const options = {
    body:
      payload.notification?.body ||
      payload.data?.body ||
      "तुमच्यासाठी नवीन सूचना आहे.",

    icon: "https://zakardenitesh.github.io/S.M.OnlineNZ/launchericon-512x512.png",

    badge: "https://zakardenitesh.github.io/S.M.OnlineNZ/launchericon-512x512.png",

    data: {
      url: payload.data?.url || "./"
    }
  };

  self.registration.showNotification(title, options);
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();

  const targetUrl = new URL(
    event.notification.data?.url || "./",
    self.location.origin
  ).href;

  event.waitUntil(
    clients.matchAll({
      type: "window",
      includeUncontrolled: true
    }).then((windowClients) => {
      for (const client of windowClients) {
        if (
          client.url.startsWith(self.location.origin) &&
          "focus" in client
        ) {
          return client.focus();
        }
      }

      return clients.openWindow(targetUrl);
    })
  );
});
