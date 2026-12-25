// Webhook di Neon Auth: invece di mandare le sue email standard, Neon chiama questa funzione
// e noi spediamo messaggi nostri (IT/EN) da steval3d@gmail.com. Registrazione: Neon -> Settings -> Better Auth -> Webhooks.
import { createPublicKey, verify as cryptoVerify } from 'node:crypto';
import { json } from '../lib/shared.mjs';
import { sendMail, mailConfigured } from '../lib/mail.mjs';
import { linkEmail, otpEmail } from '../lib/auth-templates.mjs';

const b64u = (buf) => Buffer.from(buf).toString('base64url');
let jwksCache = { at: 0, keys: [] };

async function getKey(kid) {
  const find = () => jwksCache.keys.find((k) => k.kid === kid);
  if (!find() || Date.now() - jwksCache.at > 3600e3) {
    const r = await fetch(`${process.env.NEON_AUTH_BASE_URL.replace(/\/+$/, '')}/.well-known/jwks.json`);
    if (!r.ok) throw new Error('jwks fetch failed');
    jwksCache = { at: Date.now(), keys: (await r.json()).keys || [] };
  }
  const jwk = find();
  if (!jwk) throw new Error('unknown kid');
  return createPublicKey({ key: jwk, format: 'jwk' });
}

// Firma "detached JWS" Ed25519: header..firma. Il testo firmato è header + "." + base64url(timestamp + "." + base64url(corpo grezzo))
export async function verifySignature(req, raw) {
  const sig = req.headers.get('neon-better-auth-signature') || '';
  const kid = req.headers.get('neon-better-auth-signature-kid') || '';
  const ts = req.headers.get('neon-better-auth-timestamp') || '';
  const parts = sig.split('.');
  if (parts.length !== 3 || parts[1] !== '' || !kid || !ts) return false;
  if (!(Math.abs(Date.now() - Number(ts)) < 5 * 60e3)) return false; // timestamp in millisecondi, max 5 minuti
  const input = `${parts[0]}.${b64u(`${ts}.${b64u(raw)}`)}`;
  try {
    return cryptoVerify(null, Buffer.from(input), await getKey(kid), Buffer.from(parts[2], 'base64url'));
  } catch { return false; }
}

export default async (req) => {
  if (req.method !== 'POST') return json(405, { error: 'method not allowed' });
  if (!mailConfigured() || !process.env.NEON_AUTH_BASE_URL) return json(500, { error: 'server not configured' });
  const raw = Buffer.from(await req.arrayBuffer());
  if (!(await verifySignature(req, raw))) return json(401, { error: 'bad signature' });

  let ev; try { ev = JSON.parse(raw.toString('utf8')); } catch { return json(400, { error: 'bad json' }); }
  const d = ev.event_data || {}, email = ev.user && ev.user.email;
  if (!email) return json(400, { error: 'no recipient' });
  try {
    let mail;
    if (ev.event_type === 'send.magic_link') mail = linkEmail({ linkType: d.link_type, linkUrl: d.link_url, name: ev.user.name });
    else if (ev.event_type === 'send.otp') mail = otpEmail({ code: d.otp_code, name: ev.user.name });
    else return json(200, { ignored: ev.event_type });
    await sendMail({ to: email, ...mail });
    return json(200, { success: true });
  } catch (e) {
    console.error('auth-email failed', e && e.message);
    return json(500, { error: 'send failed' }); // 5xx: Neon riprova
  }
};
