// One-off hardening of the Firebase project (run by hand from Actions): prints statuses only, never keys
import { GoogleAuth } from 'google-auth-library';
const sa = JSON.parse(process.env.FIREBASE_SA), P = sa.project_id;
const auth = new GoogleAuth({ credentials: sa, scopes: ['https://www.googleapis.com/auth/cloud-platform'] });
const tok = await auth.getAccessToken();
const call = async (url, opt = {}) => { const r = await fetch(url, { ...opt, headers: { Authorization: 'Bearer ' + tok, 'Content-Type': 'application/json', 'x-goog-user-project': P } }); let j = {}; try { j = await r.json(); } catch (e) {} return { ok: r.ok, status: r.status, j }; };
const note = (t, m) => console.log(`::notice title=${t}::${m}`);

// 1) email enumeration protection
{ const r = await call(`https://identitytoolkit.googleapis.com/admin/v2/projects/${P}/config?updateMask=emailPrivacyConfig.enableImprovedEmailPrivacy`, { method: 'PATCH', body: JSON.stringify({ emailPrivacyConfig: { enableImprovedEmailPrivacy: true } }) });
  note('email-protection', r.ok ? 'enabled' : `failed ${r.status} ${(r.j.error && r.j.error.status) || ''}`); }

// 2) restrict the browser API key to the app's websites (keeps any existing API restrictions)
{ const want = (process.env.WEB_KEY || '').trim(), REF = ['https://first115077.github.io/*', `https://${P}.firebaseapp.com/*`];
  const l = await call(`https://apikeys.googleapis.com/v2/projects/${P}/locations/global/keys`);
  if (!l.ok) note('api-key', `cannot list keys: ${l.status} ${(l.j.error && l.j.error.status) || ''}`);
  else { let done = false;
    for (const k of l.j.keys || []) { const s = await call(`https://apikeys.googleapis.com/v2/${k.name}/keyString`); if (!s.ok || s.j.keyString !== want) continue;
      const restrictions = Object.assign({}, k.restrictions || {}, { browserKeyRestrictions: { allowedReferrers: REF } }); delete restrictions.androidKeyRestrictions; delete restrictions.iosKeyRestrictions; delete restrictions.serverKeyRestrictions;
      const u = await call(`https://apikeys.googleapis.com/v2/${k.name}?updateMask=restrictions`, { method: 'PATCH', body: JSON.stringify({ restrictions }) });
      note('api-key', u.ok ? `restricted to ${REF.length} websites (api targets kept: ${(restrictions.apiTargets || []).length})` : `failed ${u.status} ${(u.j.error && u.j.error.status) || ''}`); done = true; }
    if (!done) note('api-key', `web key not found among ${(l.j.keys || []).length} keys`); } }
