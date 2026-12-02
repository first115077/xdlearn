// Applies admin/settings.json to Firebase: the Pro price and term shown on the paywall,
// and the admin role for the listed emails (once that person has signed in to the app once).
// Runs from GitHub Actions (.github/workflows/admin.yml). Prints totals only, never user data.
import { readFileSync } from 'node:fs';
import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { getAuth } from 'firebase-admin/auth';

const fail = msg => { console.log('::error title=admin::' + String(msg).replace(/\r?\n/g, ' ')); process.exit(1); };
process.on('unhandledRejection', e => fail(`${e && e.code ? e.code + ': ' : ''}${e && e.message ? e.message : e}`));
const SA = (process.env.FIREBASE_SA || '').trim();
if (!SA) fail('FIREBASE_SA secret is not set.');
let sa; try { sa = JSON.parse(SA); } catch { fail('FIREBASE_SA is not valid JSON.'); }
initializeApp({ credential: cert(sa) });
const db = getFirestore(), auth = getAuth();

const cfg = JSON.parse(readFileSync(new URL('../admin/settings.json', import.meta.url), 'utf8'));
const price = Math.max(0, Math.min(100000, Number(cfg.price) || 0));
const term = String(cfg.term || '').slice(0, 30);
// merge: the PromptPay number and LINE id set in the app stay as they are
await db.doc('lconf/main').set({ price, term, at: Date.now() }, { merge: true });
// optional PromptPay number and LINE id from the Run workflow form (kept out of the repo and the log)
const pp = String(process.env.PAY_PP || '').replace(/\D/g, '').slice(0, 13), line = String(process.env.PAY_LINE || '').trim().slice(0, 120);
if (pp) await db.doc('lconf/main').set({ pp }, { merge: true });
if (line) await db.doc('lconf/main').set({ line }, { merge: true });
const lc = (await db.doc('lconf/main').get()).data() || {};
console.log(`::notice title=price::Pro price set to ${price} THB (${term || 'no term text'}); PromptPay ${lc.pp ? 'is set' : 'NOT set yet: sales stay closed until it is entered in the app'}, LINE ${lc.line ? 'is set' : 'not set'}`);

let made = 0, already = 0, noLogin = 0, noProfile = 0;
for (const email of cfg.admins || []) {
  let u; try { u = await auth.getUserByEmail(String(email)); } catch { noLogin++; continue; }
  const ref = db.doc('users/' + u.uid), d = await ref.get();
  if (!d.exists) { noProfile++; continue; }
  if (d.data().role !== 'admin') { await ref.update({ role: 'admin' }); made++; } else already++;
}
const users = (await auth.listUsers(1000)).users.length;
console.log(`::notice title=admins::${made} made admin, ${already} already admin, ${noLogin} with no login under that email, ${noProfile} logged in but no profile yet; ${users} logins in total`);
