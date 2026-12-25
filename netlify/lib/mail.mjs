// Invio email via SMTP (Gmail o qualsiasi altro). Le credenziali stanno SOLO nelle variabili d'ambiente di Netlify.
import nodemailer from 'nodemailer';

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export const mailConfigured = () => !!(process.env.SMTP_USER && process.env.SMTP_PASS);
export const adminEmail = () => process.env.ADMIN_EMAIL || process.env.SMTP_USER;

function transport() {
  if (process.env.MAIL_DRY_RUN) return nodemailer.createTransport({ jsonTransport: true }); // solo per i test
  const port = Number(process.env.SMTP_PORT || 465);
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port,
    secure: port === 465,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  });
}

export async function sendMail({ to, subject, text, html, replyTo }) {
  const from = `"${(process.env.MAIL_FROM_NAME || 'SteVal').replace(/"/g, '')}" <${process.env.SMTP_USER}>`;
  return transport().sendMail({ from, to, subject, text, html, replyTo });
}

// Cornice HTML semplice e sobria (le email non hanno bisogno di altro)
export const layout = (title, bodyHtml) => `<!doctype html><html><body style="margin:0;background:#f4f4f5;font-family:Arial,Helvetica,sans-serif;color:#18181b">
<div style="max-width:520px;margin:0 auto;padding:24px">
<div style="font-size:22px;font-weight:700;margin-bottom:16px"><span style="color:#f97316">S</span>teVal</div>
<div style="background:#fff;border-radius:12px;padding:24px;line-height:1.5">
<h2 style="margin:0 0 12px;font-size:18px">${esc(title)}</h2>${bodyHtml}</div>
<div style="color:#71717a;font-size:12px;margin-top:16px">SteVal · stampe 3D</div></div></body></html>`;

export const button = (url, label) =>
  `<p style="margin:20px 0"><a href="${esc(url)}" style="background:#f97316;color:#fff;text-decoration:none;padding:12px 20px;border-radius:8px;font-weight:700;display:inline-block">${esc(label)}</a></p>`;
