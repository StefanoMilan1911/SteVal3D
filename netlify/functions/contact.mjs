// Modulo di contatto: il messaggio arriva nella casella dell'admin, con "rispondi" diretto al visitatore.
import { json } from '../lib/shared.mjs';
import { sendMail, mailConfigured, adminEmail, layout, esc } from '../lib/mail.mjs';

const hits = new Map(); // limite per IP (best effort: la memoria si azzera quando la funzione si riavvia)

export default async (req) => {
  if (req.method !== 'POST') return json(405, { error: 'method not allowed' });
  if (!mailConfigured()) return json(500, { error: 'server not configured' });
  const site = process.env.SITE_URL || new URL(req.url).origin;
  const origin = req.headers.get('origin');
  if (origin && origin !== site) return json(403, { error: 'forbidden' });
  let b; try { b = await req.json(); } catch { return json(400, { error: 'bad request' }); }
  if (b.website) return json(200, { success: true }); // campo trappola per i robot: finto successo
  const name = String(b.name || '').trim().slice(0, 80), email = String(b.email || '').trim().slice(0, 120), msg = String(b.message || '').trim().slice(0, 2000);
  if (!name || !/^\S+@\S+\.\S+$/.test(email) || msg.length < 5) return json(400, { error: 'invalid' });
  const ip = req.headers.get('x-nf-client-connection-ip') || 'x', now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 3600e3);
  if (recent.length >= 3) return json(429, { error: 'too many messages' });
  hits.set(ip, [...recent, now]);
  await sendMail({
    to: adminEmail(), replyTo: `"${name.replace(/["\r\n]/g, '')}" <${email}>`,
    subject: `✉️ Messaggio da ${name.replace(/[\r\n]/g, ' ')} – SteVal`,
    html: layout('Nuovo messaggio dal sito', `<p><b>${esc(name)}</b> &lt;${esc(email)}&gt;</p><p style="white-space:pre-wrap">${esc(msg)}</p><p style="color:#71717a;font-size:13px">Rispondi a questa email per scrivere al cliente.</p>`),
    text: `${name} <${email}>\n\n${msg}\n`,
  });
  return json(200, { success: true });
};
