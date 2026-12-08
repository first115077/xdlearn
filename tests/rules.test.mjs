// Security tests for firestore.rules, run against the Firestore emulator:
//   npx firebase emulators:exec --only firestore --project demo-xdlearn "node rules.test.mjs"
// Prints one line per check and exits non-zero if any attack succeeds or a normal action is blocked.
import { readFileSync } from 'node:fs';
import { initializeTestEnvironment, assertFails, assertSucceeds } from '@firebase/rules-unit-testing';
import { doc, getDoc, setDoc, updateDoc, deleteDoc, collection, getDocs, writeBatch, serverTimestamp, Timestamp } from 'firebase/firestore';

const env = await initializeTestEnvironment({
  projectId: 'demo-xdlearn',
  firestore: { rules: readFileSync(new URL('../firestore.rules', import.meta.url), 'utf8'), host: '127.0.0.1', port: 8080 },
});
const DAY = 86400000, now = () => Date.now();
const db = uid => (uid ? env.authenticatedContext(uid) : env.unauthenticatedContext()).firestore();
const learner = name => ({ name, email: name + '@x.test', role: 'pending', team: '', mode: 'learn', createdAt: 1 });

async function seed() {
  await env.clearFirestore();
  await env.withSecurityRulesDisabled(async c => {
    const f = c.firestore();
    await setDoc(doc(f, 'users/admin'), { name: 'Admin', email: 'a@x.test', role: 'admin', team: 'XD', mode: 'learn', createdAt: 1 });
    for (const u of ['alice', 'bob', 'eve']) await setDoc(doc(f, 'users/' + u), learner(u));
    await setDoc(doc(f, 'codes/XDLIFE0001'), { used: false, days: 0, note: 'customer A', createdAt: 1 });
    await setDoc(doc(f, 'codes/XDLIFE0002'), { used: false, days: 0, note: 'customer B', createdAt: 1 });
    await setDoc(doc(f, 'codes/XD30DAY001'), { used: false, days: 30, note: '', createdAt: 1 });
    await setDoc(doc(f, 'codes/XD30DAY002'), { used: false, days: 30, note: '', createdAt: 1 });
    await setDoc(doc(f, 'lconf/main'), { price: 199, term: '', pp: '0812345678', line: '@xdlearn', at: 1 });
    await setDoc(doc(f, 'plan/bob'), { json: '{}' });
  });
}
// the exact batch the app sends when a learner redeems a code
function redeem(uid, code, until) {
  const f = db(uid), b = writeBatch(f), t = now();
  b.update(doc(f, 'codes/' + code), { used: true, by: uid, at: t });
  b.set(doc(f, 'pro/' + uid), { code, at: t, until });
  return b.commit();
}

let pass = 0, fail = 0;
async function check(name, expect, fn) {
  try { await (expect === 'deny' ? assertFails(fn()) : assertSucceeds(fn())); pass++; console.log('PASS  ' + name); }
  catch (e) { fail++; console.log('FAIL  ' + name + ' :: ' + String(e && e.message || e).split('\n')[0].slice(0, 160)); }
}

await seed();
// --- sign-up and roles
await check('new learner can sign up', 'allow', () => setDoc(doc(db('carol'), 'users/carol'), learner('carol')));
await check('sign up as admin is blocked', 'deny', () => setDoc(doc(db('mallory'), 'users/mallory'), { ...learner('m'), role: 'admin' }));
await check('sign up for someone else is blocked', 'deny', () => setDoc(doc(db('mallory'), 'users/zed'), learner('zed')));
await check('learner cannot make self admin', 'deny', () => updateDoc(doc(db('alice'), 'users/alice'), { role: 'admin' }));
await check('learner can rename self', 'allow', () => updateDoc(doc(db('alice'), 'users/alice'), { name: 'Alice' }));
await check('learner cannot edit another user', 'deny', () => updateDoc(doc(db('alice'), 'users/bob'), { name: 'x' }));
await check('learner cannot read another user (email)', 'deny', () => getDoc(doc(db('alice'), 'users/bob')));
await check('learner cannot list users', 'deny', () => getDocs(collection(db('alice'), 'users')));
await check('signed-out cannot read users', 'deny', () => getDoc(doc(db(null), 'users/alice')));
await check('learner cannot delete a user', 'deny', () => deleteDoc(doc(db('alice'), 'users/bob')));
await check('admin can list users', 'allow', () => getDocs(collection(db('admin'), 'users')));

// --- Pro without paying
await check('Pro without any code is blocked', 'deny', () => setDoc(doc(db('alice'), 'pro/alice'), { code: 'NOPE', at: 1, until: 0 }));
await check('Pro naming a real code without claiming it is blocked', 'deny', () => setDoc(doc(db('alice'), 'pro/alice'), { code: 'XDLIFE0001', at: 1, until: 0 }));
await check('claiming a code without writing Pro is blocked', 'deny', () => updateDoc(doc(db('alice'), 'codes/XDLIFE0001'), { used: true, by: 'alice', at: 1 }));
await check('claiming a code for another user is blocked', 'deny', () => { const f = db('alice'), b = writeBatch(f);
  b.update(doc(f, 'codes/XDLIFE0001'), { used: true, by: 'bob', at: 1 }); b.set(doc(f, 'pro/bob'), { code: 'XDLIFE0001', at: 1, until: 0 }); return b.commit(); });
await check('lifetime from a 30-day code is blocked', 'deny', () => redeem('alice', 'XD30DAY001', 0));
await check('400 days from a 30-day code is blocked', 'deny', () => redeem('alice', 'XD30DAY001', now() + 400 * DAY));
await check('extra Pro fields are blocked', 'deny', () => { const f = db('alice'), b = writeBatch(f);
  b.update(doc(f, 'codes/XDLIFE0001'), { used: true, by: 'alice', at: 1 }); b.set(doc(f, 'pro/alice'), { code: 'XDLIFE0001', at: 1, until: 0, admin: true }); return b.commit(); });
await check('redeem lifetime code (normal purchase)', 'allow', () => redeem('alice', 'XDLIFE0001', 0));
await check('same code again by another user is blocked', 'deny', () => redeem('bob', 'XDLIFE0001', 0));
await check('same code again by the same user is blocked', 'deny', () => redeem('alice', 'XDLIFE0001', 0));
await check('resetting a used code is blocked', 'deny', () => updateDoc(doc(db('alice'), 'codes/XDLIFE0001'), { used: false }));
await check('redeem 30-day code (normal purchase)', 'allow', () => redeem('bob', 'XD30DAY001', now() + 30 * DAY));
await check('second 30-day code stacks to 60 days', 'allow', () => redeem('bob', 'XD30DAY002', now() + 60 * DAY));
await check('editing own Pro expiry directly is blocked', 'deny', () => updateDoc(doc(db('bob'), 'pro/bob'), { until: now() + 9999 * DAY }));
await check('switching own Pro to lifetime directly is blocked', 'deny', () => updateDoc(doc(db('bob'), 'pro/bob'), { until: 0 }));
await check('deleting someone else\'s Pro is blocked', 'deny', () => deleteDoc(doc(db('eve'), 'pro/bob')));
await check('writing someone else\'s Pro is blocked', 'deny', () => setDoc(doc(db('eve'), 'pro/alice'), { code: 'x', at: 1, until: 1 }));
await check('reading someone else\'s Pro is blocked', 'deny', () => getDoc(doc(db('eve'), 'pro/alice')));
await check('reading own Pro works', 'allow', () => getDoc(doc(db('alice'), 'pro/alice')));
await check('listing all Pro users is blocked', 'deny', () => getDocs(collection(db('eve'), 'pro')));

// --- codes and price (admin only)
await check('learner cannot list codes', 'deny', () => getDocs(collection(db('eve'), 'codes')));
await check('signed-out cannot look up a code', 'deny', () => getDoc(doc(db(null), 'codes/XDLIFE0002')));
await check('learner cannot create codes', 'deny', () => setDoc(doc(db('eve'), 'codes/XDFREE0001'), { used: false, days: 0, note: '', createdAt: 1 }));
await check('learner cannot delete codes', 'deny', () => deleteDoc(doc(db('eve'), 'codes/XDLIFE0002')));
await check('admin can create a code', 'allow', () => setDoc(doc(db('admin'), 'codes/XDNEW00001'), { used: false, days: 365, note: 'x', createdAt: 1 }));
await check('admin cannot create a pre-used code', 'deny', () => setDoc(doc(db('admin'), 'codes/XDNEW00002'), { used: true, days: 0, note: '', createdAt: 1 }));
await check('admin can list codes', 'allow', () => getDocs(collection(db('admin'), 'codes')));
await check('anyone can read the price', 'allow', () => getDoc(doc(db(null), 'lconf/main')));
await check('learner cannot change price or PromptPay number', 'deny', () => setDoc(doc(db('eve'), 'lconf/main'), { price: 1, term: '', pp: '0899999999', line: '', at: 1 }));
await check('admin can change price', 'allow', () => setDoc(doc(db('admin'), 'lconf/main'), { price: 249, term: '', pp: '0812345678', line: '@xdlearn', at: 2 }));

// --- other data
await check('learner cannot post scores as someone else', 'deny', () => setDoc(doc(db('eve'), 'scores/bob_2026-W49'), { uid: 'bob', week: '2026-W49', score: 999999, words: 1, name: 'bob', team: '' }));
await check('learner can post own score', 'allow', () => setDoc(doc(db('eve'), 'scores/eve_2026-W49'), { uid: 'eve', week: '2026-W49', score: 50, words: 3, name: 'eve', team: '', at: serverTimestamp() }));
await check('learner cannot write someone else\'s XP', 'deny', () => setDoc(doc(db('eve'), 'xp/bob'), { uid: 'bob', xp: 1e7, wkxp: 1, streak: 1, best: 1, wk: 'w', last: 'd', name: 'b', team: '' }));
await check('learner cannot read someone else\'s planner', 'deny', () => getDoc(doc(db('eve'), 'plan/bob')));
await check('room cannot be created in someone else\'s name', 'deny', () => setDoc(doc(db('eve'), 'rooms/ABCDE'), { code: 'ABCDE', host: 'bob', guest: '', status: 'wait', game: 'c4', hostName: 'b' }));
await check('unknown collections are closed', 'deny', () => setDoc(doc(db('eve'), 'tasks/x'), { title: 'x' }));
// --- payment slips: learner uploads, only the admin approves
const IMG = 'data:image/jpeg;base64,' + 'A'.repeat(400);
const slip = (o = {}) => ({ img: IMG, amt: 49, at: Date.now(), status: 'wait', name: 'Alice', ...o });
await check('learner can upload own slip', 'allow', () => setDoc(doc(db('alice'), 'slips/alice'), slip()));
await check('learner cannot mark own slip approved', 'deny', () => setDoc(doc(db('alice'), 'slips/alice'), slip({ status: 'ok' })));
await check('learner cannot upload a slip for someone else', 'deny', () => setDoc(doc(db('eve'), 'slips/alice'), slip()));
await check('slip must be an image', 'deny', () => setDoc(doc(db('alice'), 'slips/alice'), slip({ img: 'javascript:alert(1)' })));
await check('learner cannot see other slips', 'deny', () => getDoc(doc(db('eve'), 'slips/alice')));
await check('learner cannot list slips', 'deny', () => getDocs(collection(db('eve'), 'slips')));
await check('learner cannot grant Pro without a code', 'deny', () => setDoc(doc(db('alice'), 'pro/alice'), { code: 'SLIP', at: 1, until: 0 }));
await check('admin can list slips', 'allow', () => getDocs(collection(db('admin'), 'slips')));
await setDoc(doc(db('bob'), 'slips/bob'), slip({ name: 'Bob' }));
await check('admin can reject a slip with a reason', 'allow', () => updateDoc(doc(db('admin'), 'slips/bob'), { status: 'no', img: '', why: 'amt' }));
await check('reject reason must be one of the list', 'deny', () => updateDoc(doc(db('admin'), 'slips/bob'), { status: 'no', img: '', why: '<b>x</b>' }));
await check('rejected slip can be uploaded again', 'allow', () => setDoc(doc(db('bob'), 'slips/bob'), slip({ name: 'Bob' })));
await check('admin can grant Pro for a slip', 'allow', () => setDoc(doc(db('admin'), 'pro/alice'), { code: 'SLIP', at: 1, until: 0 }));
await check('admin can approve a slip', 'allow', () => updateDoc(doc(db('admin'), 'slips/alice'), { status: 'ok', img: '' }));
await check('approved slip cannot be re-uploaded', 'deny', () => setDoc(doc(db('alice'), 'slips/alice'), slip()));
await check('learner can delete own slip', 'allow', () => deleteDoc(doc(db('alice'), 'slips/alice')));

// --- push tokens
await check('learner can save own push token', 'allow', () => setDoc(doc(db('eve'), 'tokens/eve'), { uid: 'eve', list: ['tok'], lang: 'th', at: 1 }));
await check('learner cannot save a token for someone else', 'deny', () => setDoc(doc(db('eve'), 'tokens/alice'), { uid: 'alice', list: ['tok'], lang: 'th', at: 1 }));
await check('learner cannot read someone else\'s token', 'deny', () => getDoc(doc(db('alice'), 'tokens/eve')));

// --- account deletion (Google Play requirement): own data only
// leaderboard growth limits
await check('XP cannot jump by a huge amount in one write', 'deny', () => setDoc(doc(db('eve'), 'xp/eve'), { uid: 'eve', xp: 90000000, wkxp: 1, streak: 1, best: 1, wk: 'w', last: 'd', name: 'e', team: '', at: serverTimestamp() }));
await check('normal XP write is allowed', 'allow', () => setDoc(doc(db('eve'), 'xp/eve'), { uid: 'eve', xp: 120, wkxp: 120, streak: 1, best: 1, wk: 'w', last: 'd', name: 'e', team: '', at: serverTimestamp() }));
const xpDoc = (xp, at) => ({ uid: 'eve', xp, wkxp: Math.min(xp, 300), streak: 1, best: 1, wk: 'w', last: 'd', name: 'e', team: '', at: at === undefined ? serverTimestamp() : at });
const ago = s => Timestamp.fromMillis(Date.now() - s * 1000);
await check('XP cannot be written again within 20 seconds', 'deny', () => setDoc(doc(db('eve'), 'xp/eve'), xpDoc(130)));
await check('XP write must carry the server time', 'deny', () => setDoc(doc(db('eve'), 'xp/eve'), xpDoc(130, Date.now())));
await env.withSecurityRulesDisabled(c => setDoc(doc(c.firestore(), 'xp/eve'), xpDoc(120, ago(60))));
await check('XP may grow a little after a minute', 'allow', () => setDoc(doc(db('eve'), 'xp/eve'), xpDoc(300)));
await env.withSecurityRulesDisabled(c => setDoc(doc(c.firestore(), 'xp/eve'), xpDoc(300, ago(60))));
await check('XP may not grow by 50,000 at once', 'deny', () => setDoc(doc(db('eve'), 'xp/eve'), xpDoc(50300)));
await check('XP may not grow faster than time allows (1,000 in a minute)', 'deny', () => setDoc(doc(db('eve'), 'xp/eve'), xpDoc(1300)));
await env.withSecurityRulesDisabled(c => setDoc(doc(c.firestore(), 'xp/eve'), xpDoc(300, 1700000000000)));
await check('old XP records (time saved as a number) can still be updated once', 'allow', () => setDoc(doc(db('eve'), 'xp/eve'), xpDoc(900)));
await check('a second score write within 20 seconds is blocked', 'deny', () => setDoc(doc(db('eve'), 'scores/eve_2026-W49'), { uid: 'eve', week: '2026-W49', score: 60, words: 3, name: 'eve', team: '', at: serverTimestamp() }));
await check('weekly score cannot start at 999,999', 'deny', () => setDoc(doc(db('eve'), 'scores/eve_2026-W50'), { uid: 'eve', week: '2026-W50', score: 999999, words: 1, name: 'eve', team: '', at: serverTimestamp() }));
await check('learner cannot delete someone else\'s score', 'deny', () => deleteDoc(doc(db('alice'), 'scores/eve_2026-W49')));
await check('learner cannot delete someone else\'s XP', 'deny', () => deleteDoc(doc(db('alice'), 'xp/eve')));
await check('learner cannot delete someone else\'s account', 'deny', () => deleteDoc(doc(db('alice'), 'users/eve')));
await check('delete own score', 'allow', () => deleteDoc(doc(db('eve'), 'scores/eve_2026-W49')));
await check('delete own XP', 'allow', () => deleteDoc(doc(db('eve'), 'xp/eve')));
await check('delete own planner', 'allow', () => deleteDoc(doc(db('bob'), 'plan/bob')));
await check('delete own Pro record', 'allow', () => deleteDoc(doc(db('bob'), 'pro/bob')));
await check('delete own account', 'allow', () => deleteDoc(doc(db('eve'), 'users/eve')));
await check('signed-out cannot write anything', 'deny', () => setDoc(doc(db(null), 'scores/x_w'), { uid: 'x', week: 'w', score: 1, words: 1, name: '', team: '' }));

// paid content: only members with Pro that has not run out
await env.withSecurityRulesDisabled(async c => { const f = c.firestore();
  await setDoc(doc(f, 'paid/toeic'), { json: '{}' });
  await setDoc(doc(f, 'pro/alice'), { code: 'X', at: 1, until: 0 });
  await setDoc(doc(f, 'pro/bob'), { code: 'Y', at: 1, until: now() - DAY });
  await setDoc(doc(f, 'users/eve'), learner('eve')); });
await check('Pro member can read the full TOEIC set', 'allow', () => getDoc(doc(db('alice'), 'paid/toeic')));
await check('expired Pro cannot read the full TOEIC set', 'deny', () => getDoc(doc(db('bob'), 'paid/toeic')));
await check('non-Pro learner cannot read the full TOEIC set', 'deny', () => getDoc(doc(db('eve'), 'paid/toeic')));
await check('signed-out cannot read the full TOEIC set', 'deny', () => getDoc(doc(db(null), 'paid/toeic')));
await check('nobody can list paid content', 'deny', () => getDocs(collection(db('alice'), 'paid')));
await check('Pro member cannot change paid content', 'deny', () => setDoc(doc(db('alice'), 'paid/toeic'), { json: 'x' }));
await check('admin can read the full TOEIC set', 'allow', () => getDoc(doc(db('admin'), 'paid/toeic')));

await env.cleanup();
console.log(`\nRESULT ${pass} passed, ${fail} failed`);
if (fail) { console.log(`::error::Firestore rules: ${fail} of ${pass + fail} security checks failed`); process.exit(1); }
console.log(`::notice::Firestore rules: all ${pass} security checks passed`);
