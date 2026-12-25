var API="https://karim-comments.hosseinghayemrahimi.workers.dev";
self.addEventListener("install",function(){self.skipWaiting()});
self.addEventListener("push",function(e){
  e.waitUntil(fetch(API+"/note",{cache:"no-store"}).then(function(r){return r.json()}).catch(function(){}).then(function(n){
    n=n||{title:"KARIM",body:"خبر جدید از کریم",link:"#channel"};
    return self.registration.showNotification(n.title,{body:n.body,icon:"karim-notif.jpg",tag:"karim-news",renotify:true,data:n.link});
  }));
});
self.addEventListener("notificationclick",function(e){
  e.notification.close();
  e.waitUntil(clients.openWindow(new URL("./"+(e.notification.data||"#channel"),self.location.href).href));
});
