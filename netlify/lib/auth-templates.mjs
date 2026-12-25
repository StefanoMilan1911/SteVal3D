// Testi delle email di login (IT/EN). Se la lingua non si capisce si usa l'italiano.
import { esc, layout, button } from './mail.mjs';

const T = {
  it: {
    reset: { subject: 'Reimposta la tua password – SteVal', title: 'Reimposta la password', body: 'Hai chiesto di reimpostare la password del tuo account SteVal. Il link vale poco tempo.', cta: 'Scegli una nuova password', ignore: 'Se non sei stato tu, ignora questa email: la tua password resta com\'è.' },
    verify: { subject: 'Conferma la tua email – SteVal', title: 'Conferma la tua email', body: 'Grazie per esserti registrato su SteVal! Conferma il tuo indirizzo per attivare l\'account.', cta: 'Conferma email', ignore: 'Se non hai creato tu l\'account, ignora questa email.' },
    magic: { subject: 'Il tuo link di accesso – SteVal', title: 'Accedi a SteVal', body: 'Usa questo link per entrare nel tuo account.', cta: 'Accedi', ignore: 'Se non l\'hai chiesto tu, ignora questa email.' },
    code: { subject: 'Il tuo codice – SteVal', title: 'Il tuo codice', body: 'Il tuo codice di verifica è:', ignore: 'Se non l\'hai chiesto tu, ignora questa email.' },
    hello: 'Ciao',
  },
  en: {
    reset: { subject: 'Reset your password – SteVal', title: 'Reset your password', body: 'You asked to reset the password of your SteVal account. The link is valid for a short time.', cta: 'Choose a new password', ignore: 'If this wasn\'t you, ignore this email: your password stays as it is.' },
    verify: { subject: 'Confirm your email – SteVal', title: 'Confirm your email', body: 'Thanks for signing up to SteVal! Confirm your address to activate your account.', cta: 'Confirm email', ignore: 'If you didn\'t create this account, ignore this email.' },
    magic: { subject: 'Your sign-in link – SteVal', title: 'Sign in to SteVal', body: 'Use this link to get into your account.', cta: 'Sign in', ignore: 'If you didn\'t ask for this, ignore this email.' },
    code: { subject: 'Your code – SteVal', title: 'Your code', body: 'Your verification code is:', ignore: 'If you didn\'t ask for this, ignore this email.' },
    hello: 'Hi',
  },
};

// La lingua viaggia nel link di ritorno del sito (?lang=en), che Neon include nel link dell'email.
export function langFromLink(linkUrl) {
  try {
    const u = new URL(linkUrl);
    const cb = u.searchParams.get('callbackURL') || u.searchParams.get('callbackUrl') || '';
    const raw = (cb ? decodeURIComponent(cb) : '') + ' ' + decodeURIComponent(u.search || '');
    const m = /[?&]lang=(it|en)\b/.exec(raw);
    return m ? m[1] : 'it';
  } catch { return 'it'; }
}

const kindFromLinkType = (lt) => (/forget|reset/i.test(lt || '') ? 'reset' : /verif/i.test(lt || '') ? 'verify' : 'magic');

export function linkEmail({ linkType, linkUrl, name }) {
  const lang = langFromLink(linkUrl), k = T[lang][kindFromLinkType(linkType)], hello = T[lang].hello;
  const who = name ? `${hello} ${esc(name)},` : `${hello},`;
  const html = layout(k.title, `<p>${who}</p><p>${esc(k.body)}</p>${button(linkUrl, k.cta)}<p style="color:#71717a;font-size:13px">${esc(k.ignore)}</p>`);
  const text = `${name ? hello + ' ' + name : hello},\n\n${k.body}\n\n${k.cta}: ${linkUrl}\n\n${k.ignore}\n`;
  return { subject: k.subject, html, text };
}

export function otpEmail({ code, name, lang = 'it' }) {
  const k = T[lang].code, hello = T[lang].hello;
  const who = name ? `${hello} ${esc(name)},` : `${hello},`;
  const html = layout(k.title, `<p>${who}</p><p>${esc(k.body)}</p><p style="font-size:28px;letter-spacing:6px;font-weight:700">${esc(code)}</p><p style="color:#71717a;font-size:13px">${esc(k.ignore)}</p>`);
  return { subject: k.subject, html, text: `${hello},\n\n${k.body} ${code}\n\n${k.ignore}\n` };
}
