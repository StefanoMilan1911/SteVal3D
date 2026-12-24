# SteVal

Negozio online per le stampe 3D di Stefano: sito + app installabile (PWA). Backend su **Neon** (database Postgres + login), foto su Neon Object Storage, sito su Netlify.

## Com'è organizzato

```
Steval/
├── web/                    ← SOLO questa cartella va online (Netlify)
│   ├── index.html          negozio
│   ├── admin.html          pannello admin
│   ├── css/style.css
│   ├── js/                 app.js, admin.js, i18n.js, backend.js, config.js
│   │   └── vendor/neon.js  libreria Neon (copia locale, niente CDN)
│   ├── icons/  manifest.webmanifest  sw.js
├── netlify/functions/      funzioni server: caricano/cancellano le foto (solo admin)
│   (netlify/lib/ = codice condiviso)
├── database/
│   ├── schema.sql          database completo (da eseguire su Neon)
│   └── make-admin.sql      ti rende admin dopo la registrazione
├── docs/
│   ├── SETUP-NEON.md       configurazione passo-passo (leggila per prima)
│   └── SICUREZZA.md        cosa è pubblico, cosa no
├── package.json            dipendenze delle funzioni
└── netlify.toml            Netlify pubblica "web" + protezioni (CSP ecc.)
```

## Aggiornare il sito
Modifica i file in `web/`, poi `commit` + `push`: Netlify ripubblica da solo.

## config.js
`web/js/config.js` contiene solo i due indirizzi PUBBLICI di Neon (Auth e Data API). Mai password o chiavi segrete: quelle vanno solo nelle variabili d'ambiente di Netlify.
