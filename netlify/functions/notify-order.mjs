// Avvisa l'admin (via email) che è arrivato un ordine. Non contiene dati del cliente: i dettagli sono nel pannello admin.
// Così, anche se qualcuno chiamasse questa funzione a mano, al massimo ti arriva un avviso (limitato a uno ogni 20 secondi).
import { json } from '../lib/shared.mjs';
import { sendMail, mailConfigured, adminEmail, layout, button } from '../lib/mail.mjs';

let last = 0;

export default async (req) => {
  if (req.method !== 'POST') return json(405, { error: 'method not allowed' });
  if (!mailConfigured()) return json(500, { error: 'server not configured' });
  const site = process.env.SITE_URL || new URL(req.url).origin;
  const origin = req.headers.get('origin');
  if (origin && origin !== site) return json(403, { error: 'forbidden' });
  if (Date.now() - last < 20e3) return json(200, { skipped: true });
  last = Date.now();
  const url = `${site}/admin.html`;
  await sendMail({
    to: adminEmail(),
    subject: '🖨️ Nuovo ordine su SteVal',
    html: layout('Nuovo ordine', `<p>È arrivato un nuovo ordine sul negozio.</p>${button(url, 'Apri il pannello admin')}`),
    text: `È arrivato un nuovo ordine sul negozio.\nApri il pannello admin: ${url}\n`,
  });
  return json(200, { success: true });
};
