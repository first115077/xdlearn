// Phone notifications for XD Learn while the app is closed. Runs every few minutes from GitHub Actions
// (.github/workflows/push.yml): tells admins about new payment slips, and tells a customer when their slip is
// approved or rejected. Logs totals only, never names, slips or tokens.
import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore, FieldValue } from 'firebase-admin/firestore';
import { getMessaging } from 'firebase-admin/messaging';

const fail = msg => { console.log('::error title=push::' + String(msg).replace(/\r?\n/g, ' ')); process.exit(1); };
process.on('unhandledRejection', e => fail(`${e && e.code ? e.code + ': ' : ''}${e && e.message ? e.message : e}`));
const SA = (process.env.FIREBASE_SA || '').trim();
if (!SA) { console.log('::warning title=push::FIREBASE_SA secret is not set - nothing to do.'); process.exit(0); }
let sa; try { sa = JSON.parse(SA); } catch { fail('FIREBASE_SA is not valid JSON.'); }
initializeApp({ credential: cert(sa) });
const db = getFirestore();

const T = {
  newSlip: { th: '💳 สลิปใหม่รอตรวจ', en: '💳 New slip to check', zh: '💳 新付款待确认' },
  ok: { th: '🎉 ปลดล็อก Pro แล้ว', en: '🎉 Pro unlocked', zh: '🎉 Pro 已解锁' },
  okB: { th: 'สลิปผ่านแล้ว ขอบคุณที่สนับสนุน XD Learn', en: 'Your slip was approved. Thanks for supporting XD Learn', zh: '付款已确认，感谢支持 XD Learn' },
  no: { th: 'สลิปไม่ผ่าน', en: 'Slip not approved', zh: '付款截图未通过' },
  noB: { th: 'แตะเพื่อดูเหตุผลและแนบสลิปใหม่', en: 'Tap to see why and attach a new slip', zh: '点按查看原因并重新上传' },
  amt: { th: 'ยอดเงินไม่ตรงกับราคา', en: 'The amount does not match the price', zh: '金额与价格不符' },
  none: { th: 'ยังไม่พบเงินเข้าบัญชี', en: 'The payment has not arrived', zh: '未收到款项' },
  blur: { th: 'รูปสลิปไม่ชัด หรือไม่ใช่สลิป', en: 'The image is unclear or not a slip', zh: '图片不清楚或不是付款截图' },
  dup: { th: 'สลิปนี้เคยใช้แล้ว', en: 'This slip was already used', zh: '该付款截图已被使用' },
};
const t = (k, lang) => (T[k] && (T[k][lang] || T[k].th)) || '';

const tokCache = {};
let sent = 0, dropped = 0;
async function push(uid, title, body, v, tag) {
  if (!(uid in tokCache)) tokCache[uid] = (await db.doc('tokens/' + uid).get()).data() || null;
  const tk = tokCache[uid]; if (!tk || !Array.isArray(tk.list) || !tk.list.length) return;
  const lang = ['th', 'en', 'zh'].includes(tk.lang) ? tk.lang : 'th';
  const data = { title: title(lang), body: body(lang), v, tag };
  const res = await getMessaging().sendEach(tk.list.map(token => ({ token, data, webpush: { headers: { Urgency: 'high', TTL: '86400' } } })));
  sent += res.successCount;
  const bad = res.responses.map((r, i) => (!r.success && /registration-token-not-registered|invalid-argument|invalid-registration-token/.test((r.error && r.error.code) || '')) ? tk.list[i] : null).filter(Boolean);
  if (bad.length) { dropped += bad.length; await db.doc('tokens/' + uid).update({ list: FieldValue.arrayRemove(...bad) }); }
}

const slips = (await db.collection('slips').get()).docs;
const admins = (await db.collection('users').where('role', '==', 'admin').get()).docs.map(d => d.id);
let toAdmins = 0, toCustomers = 0;
for (const d of slips) {
  const s = d.data();
  if (s.status === 'wait' && s.nw !== s.at) {
    for (const a of admins) await push(a, l => t('newSlip', l), () => `${String(s.name || '').slice(0, 40)} · ${Number(s.amt) || ''} ฿`, 'slips', 'slip-' + d.id);
    await d.ref.update({ nw: s.at }); toAdmins++;
  } else if ((s.status === 'ok' || s.status === 'no') && s.nr !== s.status + ':' + s.at) {
    if (s.status === 'ok') await push(d.id, l => t('ok', l), l => t('okB', l), 'home', 'slip');
    else await push(d.id, l => t('no', l), l => t(s.why, l) || t('noB', l), 'home', 'slip');
    await d.ref.update({ nr: s.status + ':' + s.at }); toCustomers++;
  }
}
console.log(`::notice title=push::${toAdmins} new slips announced to ${admins.length} admin(s), ${toCustomers} results sent to customers, ${sent} notifications delivered, ${dropped} expired tokens removed`);
