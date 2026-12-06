/* Uni-Mart push service worker: app/browser band ho tab bhi notification dikhata hai. */
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js',
              'https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');
firebase.initializeApp({
  apiKey: 'AIzaSyDmXFR2rf9--YUyX6WxlEwanFuBUqjvmbE',
  authDomain: 'unimart-ils.firebaseapp.com',
  projectId: 'unimart-ils',
  messagingSenderId: '140948963856',
  appId: '1:140948963856:web:2c98ba855eedae88fb8095'
});
firebase.messaging();
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
