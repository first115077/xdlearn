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
let ev = {}; try { ev = JSON.parse(readFileSync(process.env.GITHUB_EVENT_PATH || '', 'utf8')); } catch {}
// read from the event file, not env: GitHub prints step env values in the public run log
const pp = String(ev.inputs?.pp || '').replace(/\D/g, '').slice(0, 13), line = String(ev.inputs?.line || '').trim().slice(0, 120);
if (pp) await db.doc('lconf/main').set({ pp }, { merge: true });
if (line) await db.doc('lconf/main').set({ line }, { merge: true });
const lc = (await db.doc('lconf/main').get()).data() || {};
console.log(`::notice title=price::Pro price set to ${price} THB (${term || 'no term text'}); PromptPay ${lc.pp ? 'is set' : 'NOT set yet: sales stay closed until it is entered in the app'}, LINE ${lc.line ? 'is set' : 'not set'}`);

// match an admin email against the login email or any linked provider's email (Google can leave the top-level email empty)
const all = (await auth.listUsers(1000)).users;
const emailsOf = u => [u.email, ...(u.providerData || []).map(p => p.email)].filter(Boolean).map(e => e.toLowerCase());
let made = 0, already = 0, noLogin = 0, noProfile = 0, filled = 0;
// admin emails can also come from the ADMIN_EMAILS secret (comma separated) so they need not sit in the public repo
const ADMINS = [...(cfg.admins || []), ...String(process.env.ADMIN_EMAILS || '').split(',')].map(e => String(e).trim().toLowerCase()).filter(Boolean);
for (const email of ADMINS) {
  const u = all.find(x => emailsOf(x).includes(email));
  if (!u) { noLogin++; continue; }
  const ref = db.doc('users/' + u.uid), d = await ref.get();
  if (!d.exists) { noProfile++; continue; }
  if (d.data().role !== 'admin') { await ref.update({ role: 'admin' }); made++; } else already++;
}
// one-off bootstrap: when the owner's Google login carried no email, make the project's only login the admin
if (cfg.makeOnlyLoginAdmin && all.length === 1) { const ref = db.doc('users/' + all[0].uid), d = await ref.get();
  if (d.exists && d.data().role !== 'admin') { await ref.update({ role: 'admin' }); made++; } }
// fill in a missing email on profiles from the login record, so the app can show it
for (const u of all) {
  const e = emailsOf(u)[0]; if (!e) continue;
  const ref = db.doc('users/' + u.uid), d = await ref.get();
  if (d.exists && !d.data().email) { await ref.update({ email: e }); filled++; }
}
// lifetime Pro for the listed emails (e.g. the Google Play review account), once that login exists
let proMade = 0, proWait = 0;
for (const email of (cfg.pro || []).map(e => String(e).toLowerCase())) {
  const u = all.find(x => emailsOf(x).includes(email));
  if (!u) { proWait++; continue; }
  const ref = db.doc('pro/' + u.uid), d = await ref.get();
  if (!d.exists || d.data().until !== 0) { await ref.set({ code: 'GRANT', at: Date.now(), until: 0 }); proMade++; }
}
console.log(`::notice title=pro::${proMade} granted lifetime Pro, ${proWait} listed but not signed up yet`);
const prov = {}; for (const u of all) for (const p of (u.providerData.length ? u.providerData.map(p => p.providerId) : ['none'])) prov[p] = (prov[p] || 0) + 1;
console.log(`::notice title=admins::${made} made admin, ${already} already admin, ${noLogin} with no login under that email, ${noProfile} logged in but no profile yet; ${all.length} logins (${Object.entries(prov).map(([k, v]) => k + ' ' + v).join(', ')}; ${all.filter(u => !u.email).length} without a top-level email); ${filled} profile emails filled in`);
