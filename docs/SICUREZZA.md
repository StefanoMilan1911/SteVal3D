# Sicurezza di SteVal

## Cosa si vede con F12 (ed è normale)
Tutto ciò che arriva al browser è leggibile da chiunque: HTML, CSS, JavaScript e gli indirizzi pubblici di Neon (Auth e Data API). Non si può nascondere, nemmeno con minificazione. Per questo la sicurezza **non sta nel codice del sito** ma nelle regole del database (permessi e RLS), che girano sul server di Neon.

## Cosa NON deve mai finire nel sito o su GitHub
- la password del database (stringa di connessione `postgresql://...`)
- la chiave segreta delle foto (`S3_SECRET_ACCESS_KEY`, `nak_live_...`)
- chiavi segrete di Stripe (`sk_...`) e del webhook (`whsec_...`)
Queste vanno solo nelle variabili d'ambiente di Netlify.

## Cosa può fare un visitatore (anche se manomette il browser)
| Azione | Risultato |
|---|---|
| Leggere i prodotti | sì (pubblici) |
| Leggere gli ordini degli altri | no |
| Creare/modificare/cancellare prodotti o foto | no, solo admin |
| Diventare admin | no: nessuna regola permette di scrivere nella tabella admin |
| Creare un ordine con prezzo falso | no: prezzo, totale, stato, data e utente li decide il database |
| Spam di ordini | limitato: max 5 all'ora per email, max 30 righe per ordine |
| Caricare o cancellare foto | solo admin: la funzione server controlla il login prima di firmare il caricamento |

## Checklist
1. Password admin lunga e unica; autenticazione a due fattori su Neon, GitHub e Netlify.
2. Neon → Better Auth → Domains: solo l'indirizzo Netlify del sito; "Allow Localhost" spento in produzione.
3. Neon → Data API → **Check tables**: ogni tabella deve risultare protetta da RLS.
4. GitHub: repository privato (Netlify funziona uguale).
5. Prima di vendere a clienti reali: pagine Privacy e Termini (i dati dei clienti sono dati personali, GDPR).
