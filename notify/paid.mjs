// Stores paid content (for example the full TOEIC set) in Firestore, where the rules let only Pro members read it.
// The content arrives gzip+base64 in the workflow_dispatch input "data". It is read from the event file, never from
// env, so it does not appear in the public run log. Prints only the document name and size.
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

const fail = msg => { console.log('::error title=paid::' + String(msg).replace(/\r?\n/g, ' ')); process.exit(1); };
process.on('unhandledRejection', e => fail(`${e && e.code ? e.code + ': ' : ''}${e && e.message ? e.message : e}`));
const SA = (process.env.FIREBASE_SA || '').trim();
if (!SA) fail('FIREBASE_SA secret is not set.');
let sa; try { sa = JSON.parse(SA); } catch { fail('FIREBASE_SA is not valid JSON.'); }
const ev = JSON.parse(readFileSync(process.env.GITHUB_EVENT_PATH, 'utf8'));
const name = String(ev.inputs?.doc || '').trim(), data = String(ev.inputs?.data || '').trim();
if (!/^[a-z0-9-]{1,40}$/.test(name)) fail('doc must be a short lowercase name, like "toeic".');
if (!data) fail('data is empty.');
let json; try { json = gunzipSync(Buffer.from(data, 'base64')).toString('utf8'); JSON.parse(json); } catch { fail('data is not gzip+base64 JSON.'); }
if (json.length > 900000) fail('content is too big for one document.');
initializeApp({ credential: cert(sa) });
await getFirestore().doc('paid/' + name).set({ json, at: Date.now() });
console.log(`Saved paid/${name}: ${json.length} characters.`);
