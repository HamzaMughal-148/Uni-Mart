/* Har nayi notification (/um/notifs/{id}) par us user/staff ke saare phones ko push bhejta hai.
   "to" = student ka uid, ya 'canteen', ya 'admin' (app yehi likhti hai). */
const { onValueCreated } = require('firebase-functions/v2/database');
const admin = require('firebase-admin');
admin.initializeApp();

/* >>> apni hosted website ka link likhein (https:// zaroori hai), aakhir mein / ke saath <<< */
const SITE_URL = 'https://unimart-ils.web.app/';

exports.sendPush = onValueCreated({ ref: '/um/notifs/{id}', region: 'us-central1' }, async (event) => {
  const n = event.data.val();
  if (!n || n.read || !n.to) return;
  const snap = await admin.database().ref('/tokens/' + n.to).get();
  const entries = Object.entries(snap.val() || {}).filter(([, x]) => x && x.t);
  if (!entries.length) return;
  const res = await admin.messaging().sendEachForMulticast({
    tokens: entries.map(([, x]) => x.t),
    notification: { title: n.title || 'Uni-Mart', body: n.body || '' },
    webpush: {
      notification: { tag: event.params.id, icon: SITE_URL + 'logo-192.png', badge: SITE_URL + 'logo-192.png' },
      fcmOptions: { link: SITE_URL }
    },
    android: { priority: 'high' }
  });
  const dead = ['messaging/registration-token-not-registered', 'messaging/invalid-registration-token'];
  await Promise.all(res.responses.map((r, i) =>
    !r.success && r.error && dead.includes(r.error.code)
      ? admin.database().ref('/tokens/' + n.to + '/' + entries[i][0]).remove() : null));
});
