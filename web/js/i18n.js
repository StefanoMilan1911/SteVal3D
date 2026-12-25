// SteVal translations (IT / EN). To add a language (e.g. Spanish) copy a block, translate it,
// and add a <button data-lang="es">ES</button> in the header.
const I18N = {
  it: {
    pageTitle: 'SteVal — Progetti stampati in 3D, a prezzi migliori',
    navShop: 'Negozio', install: 'Installa app', cart: 'Carrello',
    pill: '🖨️ Stampato strato dopo strato, spedito a casa tua',
    heroH1: 'Ottime stampe 3D, <span>più economiche</span> dei grandi marketplace',
    heroP: 'Gli stessi modelli che vedi sui grandi store: acquistali direttamente da noi con uno sconto esclusivo.',
    shop: 'Negozio', searchPh: 'Cerca prodotti…', loading: 'Caricamento…',
    notConnected: 'Negozio non ancora collegato.<br>Apri <code>config.js</code> e inserisci gli indirizzi di Neon.',
    noMatch: 'Nessun prodotto corrisponde alla ricerca.', noProducts: 'Ancora nessun prodotto: torna presto! 🖨️',
    all: 'Tutti', addToCart: 'Aggiungi al carrello', alsoOn: 'Anche su {name} ↗', marketplace: 'marketplace',
    compare: 'Su {name} costa {price}. Comprando qui <b>risparmi {save}</b>.',
    cartTitle: 'Il tuo carrello', cartEmpty: 'Il carrello è vuoto.', total: 'Totale',
    namePh: 'Il tuo nome *', emailPh: 'Email *', phonePh: 'Telefono (facoltativo)',
    notePh: 'Colore, misura, indirizzo di consegna, note…',
    sendOrder: "Invia richiesta d'ordine", orderNote: 'Ti contatteremo per confermare e accordarci su pagamento e spedizione.',
    added: 'Aggiunto al carrello', errNameEmail: "Inserisci il tuo nome e un'email valida", errEmpty: 'Il carrello è vuoto',
    errSend: "Impossibile inviare l'ordine, riprova", orderSent: 'Ordine inviato! Ti contatteremo presto 🎉',
    errLoad: 'Impossibile caricare i prodotti', errNotConn: 'Negozio non collegato',
    footer: '© {year} SteVal · Stampato in 3D con ❤️',
    privacyLink: 'Privacy', privacyNote: 'Inviando accetti che usiamo questi dati solo per gestire la tua richiesta.',
    account: 'Account', login: 'Accedi', signup: 'Registrati', logout: 'Esci', fullName: 'Nome e cognome',
    pwPh: 'Password', pwPhNew: 'Password (min. 8 caratteri)', forgot: 'Password dimenticata?',
    haveAccount: 'Hai già un account? Accedi', noAccount: 'Non hai un account? Registrati', backLogin: '← Torna al login',
    titleIn: 'Accedi al tuo account', titleUp: 'Crea il tuo account', titleForgot: 'Recupera la password', titleNewPw: 'Scegli una nuova password',
    sendLink: 'Invia link di recupero', savePw: 'Salva password',
    checkEmail: "Controlla la tua email: ti abbiamo inviato un link per confermare l'account.",
    resetSent: "Se l'email è registrata, riceverai un link per reimpostare la password.",
    pwUpdated: 'Password aggiornata ✓', welcome: 'Bentornato!', signedUp: 'Account creato ✓ Benvenuto!', ctTitle: 'Scrivici', ctSub: 'Domande, richieste su misura o offerte? Rispondiamo via email.', ctMsgPh: 'Il tuo messaggio', ctSend: 'Invia messaggio', ctSent: 'Messaggio inviato ✓ Ti risponderemo presto', ctErr: 'Non sono riuscito a inviare. Riprova tra poco.', ctInvalid: 'Compila nome, email valida e messaggio', loggedOut: 'Sei uscito dall\'account',
    authWrong: 'Email o password errate', authExists: 'Esiste già un account con questa email',
    authConfirm: 'Prima conferma la tua email (controlla la posta)', pwShort: 'La password deve avere almeno 8 caratteri',
    authRate: 'Troppi tentativi, riprova tra qualche minuto', authErr: 'Errore:',
    loggedAs: 'Connesso come', myOrders: 'I miei ordini', noMyOrders: 'Non hai ancora ordini.', adminPanel: 'Pannello admin ⚙️',
    a_noPerm: 'Questo account non è un amministratore. Accedi con l\'account admin.',
    // ----- admin -----
    a_title: 'SteVal Admin', a_admin: 'admin', a_viewStore: 'Vai al negozio', a_logout: 'Esci',
    a_loginTitle: 'Accesso admin', a_emailPh: 'Email', a_pwPh: 'Password', a_login: 'Accedi', a_wrong: 'Email o password errate',
    a_add: 'Aggiungi prodotto', a_edit: 'Modifica prodotto',
    a_fTitle: 'Titolo (italiano) *', a_fTitleEn: 'Titolo (inglese, facoltativo)',
    a_fDesc: 'Descrizione (italiano)', a_fDescEn: 'Descrizione (inglese, facoltativa)',
    a_descPh: 'Materiale, misure, tempo di stampa, colori…',
    a_fPrice: 'Il tuo prezzo (€) *', a_fMarketPrice: 'Prezzo sul marketplace (€)', a_fMarketName: 'Nome marketplace', a_fCategory: 'Categoria',
    a_fMarketLink: 'Link al marketplace', a_fPhotos: 'Foto (max 8, vengono ridimensionate in automatico)', a_choose: '📷 Clicca per scegliere le foto',
    a_save: 'Salva prodotto', a_cancel: 'Annulla',
    a_tabP: 'Prodotti', a_tabO: 'Ordini', a_noProducts: 'Ancora nessun prodotto. Aggiungi il primo qui a sinistra 👈',
    a_noOrders: 'Ancora nessun ordine.', a_editBtn: 'Modifica', a_delBtn: 'Elimina', a_confirmDel: 'Eliminare questo prodotto e le sue foto?',
    a_photos: 'foto', a_uploading: 'Caricamento foto', a_saved: 'Salvato ✓', a_deleted: 'Eliminato', a_updated: 'Aggiornato',
    a_errMax: 'Massimo 8 foto per prodotto', a_errUrl: 'Il link deve iniziare con http(s)://', a_errType: 'solo JPG, PNG, WEBP, GIF',
    a_errBig: 'supera gli 8MB', a_errLoad: 'Impossibile caricare i dati (hai eseguito schema.sql su Neon?)', a_errPrefix: 'Errore: ',
    a_notConfTitle: 'Non configurato', a_notConfText: 'Apri <code>config.js</code> e inserisci gli indirizzi di Neon.',
    a_variants: 'Varianti (facoltative)', a_varHint: 'Es. gruppo "Colore" con le opzioni Nero, Bianco, Rosso. Il prezzo extra si somma al prezzo base.',
    a_addGroup: '+ Aggiungi gruppo (es. Colore)', a_addOpt: '+ opzione', a_gName: 'Nome gruppo (es. Colore)', a_gNameEn: 'Inglese (es. Colour)',
    a_oLabel: 'Opzione (es. Nero)', a_oLabelEn: 'Inglese (es. Black)', a_oDelta: '+ prezzo €',
    a_errVar: 'Ogni gruppo ha bisogno di un nome e di almeno un\'opzione; nomi e opzioni non possono ripetersi',
    st_new: 'nuovo', st_confirmed: 'confermato', st_printing: 'in stampa', st_shipped: 'spedito', st_done: 'completato', st_cancelled: 'annullato',
  },
  en: {
    pageTitle: 'SteVal — 3D printed projects, better prices',
    navShop: 'Shop', install: 'Install app', cart: 'Cart',
    pill: '🖨️ Printed layer by layer, shipped to you',
    heroH1: 'Great 3D prints, <span>cheaper</span> than the big marketplaces',
    heroP: 'Same designs you see on famous stores — buy them directly from us and get an exclusive discount.',
    shop: 'Shop', searchPh: 'Search products…', loading: 'Loading…',
    notConnected: 'Store not connected yet.<br>Open <code>config.js</code> and add your Neon addresses.',
    noMatch: 'No products match your search.', noProducts: 'No products yet — check back soon! 🖨️',
    all: 'All', addToCart: 'Add to cart', alsoOn: 'Also on {name} ↗', marketplace: 'marketplace',
    compare: 'On {name} it costs {price}. Buy here and <b>save {save}</b>.',
    cartTitle: 'Your cart', cartEmpty: 'Your cart is empty.', total: 'Total',
    namePh: 'Your name *', emailPh: 'Email *', phonePh: 'Phone (optional)',
    notePh: 'Colour, size, delivery address, notes…',
    sendOrder: 'Send order request', orderNote: "We'll contact you to confirm and arrange payment & shipping.",
    added: 'Added to cart', errNameEmail: 'Please enter your name and a valid email', errEmpty: 'Your cart is empty',
    errSend: 'Could not send the order, please try again', orderSent: 'Order sent! We will contact you soon 🎉',
    errLoad: 'Could not load products', errNotConn: 'Store not connected',
    footer: '© {year} SteVal · 3D printed with ❤️',
    privacyLink: 'Privacy', privacyNote: 'By sending you agree we use this data only to handle your request.',
    account: 'Account', login: 'Log in', signup: 'Sign up', logout: 'Log out', fullName: 'Full name',
    pwPh: 'Password', pwPhNew: 'Password (min. 8 characters)', forgot: 'Forgot password?',
    haveAccount: 'Already have an account? Log in', noAccount: "Don't have an account? Sign up", backLogin: '← Back to login',
    titleIn: 'Log in to your account', titleUp: 'Create your account', titleForgot: 'Reset your password', titleNewPw: 'Choose a new password',
    sendLink: 'Send reset link', savePw: 'Save password',
    checkEmail: 'Check your email: we sent you a link to confirm your account.',
    resetSent: 'If the email is registered, you will receive a link to reset your password.',
    pwUpdated: 'Password updated ✓', welcome: 'Welcome back!', signedUp: 'Account created ✓ Welcome!', ctTitle: 'Contact us', ctSub: 'Questions, custom requests or offers? We reply by email.', ctMsgPh: 'Your message', ctSend: 'Send message', ctSent: 'Message sent ✓ We\'ll reply soon', ctErr: 'Could not send. Please try again shortly.', ctInvalid: 'Fill in name, a valid email and a message', loggedOut: 'You are logged out',
    authWrong: 'Wrong email or password', authExists: 'An account with this email already exists',
    authConfirm: 'Please confirm your email first (check your inbox)', pwShort: 'Password must be at least 8 characters',
    authRate: 'Too many attempts, please try again in a few minutes', authErr: 'Error:',
    loggedAs: 'Logged in as', myOrders: 'My orders', noMyOrders: "You don't have any orders yet.", adminPanel: 'Admin panel ⚙️',
    a_noPerm: 'This account is not an administrator. Please log in with the admin account.',
    // ----- admin -----
    a_title: 'SteVal Admin', a_admin: 'admin', a_viewStore: 'View store', a_logout: 'Log out',
    a_loginTitle: 'Admin login', a_emailPh: 'Email', a_pwPh: 'Password', a_login: 'Log in', a_wrong: 'Wrong email or password',
    a_add: 'Add product', a_edit: 'Edit product',
    a_fTitle: 'Title (Italian) *', a_fTitleEn: 'Title (English, optional)',
    a_fDesc: 'Description (Italian)', a_fDescEn: 'Description (English, optional)',
    a_descPh: 'Material, size, print time, colours…',
    a_fPrice: 'Your price (€) *', a_fMarketPrice: 'Marketplace price (€)', a_fMarketName: 'Marketplace name', a_fCategory: 'Category',
    a_fMarketLink: 'Marketplace link', a_fPhotos: 'Photos (max 8, automatically resized)', a_choose: '📷 Click to choose photos',
    a_save: 'Save product', a_cancel: 'Cancel',
    a_tabP: 'Products', a_tabO: 'Orders', a_noProducts: 'No products yet. Add your first one on the left 👈',
    a_noOrders: 'No orders yet.', a_editBtn: 'Edit', a_delBtn: 'Delete', a_confirmDel: 'Delete this product and its photos?',
    a_photos: 'photo(s)', a_uploading: 'Uploading photos', a_saved: 'Saved ✓', a_deleted: 'Deleted', a_updated: 'Updated',
    a_errMax: 'Max 8 photos per product', a_errUrl: 'Marketplace link must start with http(s)://', a_errType: 'only JPG, PNG, WEBP, GIF',
    a_errBig: 'is bigger than 8MB', a_errLoad: 'Could not load data (did you run schema.sql on Neon?)', a_errPrefix: 'Error: ',
    a_notConfTitle: 'Not configured', a_notConfText: 'Open <code>config.js</code> and add your Neon addresses.',
    a_variants: 'Variants (optional)', a_varHint: 'E.g. a "Colour" group with options Black, White, Red. The extra price is added to the base price.',
    a_addGroup: '+ Add group (e.g. Colour)', a_addOpt: '+ option', a_gName: 'Group name (e.g. Colour)', a_gNameEn: 'English name',
    a_oLabel: 'Option (e.g. Black)', a_oLabelEn: 'English label', a_oDelta: '+ price €',
    a_errVar: 'Each group needs a name and at least one option; names and options must be unique',
    st_new: 'new', st_confirmed: 'confirmed', st_printing: 'printing', st_shipped: 'shipped', st_done: 'done', st_cancelled: 'cancelled',
  },
};

let LANG = (() => {
  try { const q = new URLSearchParams(location.search).get('lang'); if (q === 'it' || q === 'en') return q; } catch {}
  try { const s = localStorage.getItem('steval_lang'); if (s === 'it' || s === 'en') return s; } catch {}
  return (navigator.language || 'en').toLowerCase().startsWith('it') ? 'it' : 'en';
})();

// t('key', {name: 'x'}) — values are HTML-escaped because some strings are inserted as HTML
const escT = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
function t(key, vars = {}) {
  let s = (I18N[LANG] && I18N[LANG][key]) ?? I18N.en[key] ?? key;
  const all = { year: new Date().getFullYear(), ...vars };
  for (const [k, v] of Object.entries(all)) s = s.split('{' + k + '}').join(escT(v));
  return s;
}

function applyI18n() {
  document.documentElement.lang = LANG;
  document.querySelectorAll('[data-i18n]').forEach((e) => { e.textContent = t(e.dataset.i18n); });
  document.querySelectorAll('[data-i18n-html]').forEach((e) => { e.innerHTML = t(e.dataset.i18nHtml); });
  document.querySelectorAll('[data-i18n-ph]').forEach((e) => { e.placeholder = t(e.dataset.i18nPh); });
  document.title = t(document.body.dataset.title || 'pageTitle');
  document.querySelectorAll('[data-lang]').forEach((b) => b.classList.toggle('on', b.dataset.lang === LANG));
}

function setLang(l) {
  if (!I18N[l] || l === LANG) return;
  LANG = l;
  try { localStorage.setItem('steval_lang', l); } catch {}
  applyI18n();
  document.dispatchEvent(new Event('langchange'));
}

document.querySelectorAll('[data-lang]').forEach((b) => { b.onclick = () => setLang(b.dataset.lang); });
applyI18n();
