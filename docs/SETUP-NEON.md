# Configurazione di SteVal su Neon (una volta sola)

## 1. Database
1. Neon → progetto SteVal → **SQL Editor** → incolla TUTTO `database/schema.sql` → Run.
2. Controlla che non ci siano errori in rosso. Se `anonymous` o `auth.user_id` non esistono, il Data API non è attivo con Neon Auth: attivalo dalla pagina Data API.

## 2. Login (Better Auth)
Neon → **Settings → Better Auth → Domains**: aggiungi `https://steval3d.netlify.app`. Poi spegni "Allow Localhost" (serve solo per provare sul tuo PC).

## 3. Foto
1. Neon → **Storage** → Create bucket → nome **`products`** (minuscolo) → **Public**.
2. Neon → **Settings → Credentials → Create credential** con permessi `storage:read` e `storage:write`. Copia **Access key ID** (`nak_live_...`) e **Secret** (si vede UNA sola volta).
3. Neon → **Connect → Storage**: copia l'indirizzo dell'endpoint S3 (`https://br-....storage....neon.tech`).

## 4. Variabili su Netlify
Netlify → Site configuration → **Environment variables** → aggiungi (segna come *secret* le chiavi):

| Nome | Valore |
|---|---|
| `NEON_DATA_API_URL` | `https://ep-hidden-voice-bh8qirly.apirest.c-10.eu-central-1.aws.neon.tech/neondb/rest/v1` |
| `S3_ENDPOINT` | l'endpoint del punto 3 |
| `S3_ACCESS_KEY_ID` | `nak_live_...` |
| `S3_SECRET_ACCESS_KEY` | il secret |
| `S3_REGION` | `eu-central-1` |
| `S3_BUCKET` | `products` |

Poi: Deploys → **Trigger deploy → Clear cache and deploy site**.
Queste chiavi NON vanno mai in un file del progetto, su GitHub o in chat.

## 5. Il tuo account admin
1. Apri il sito → Account → **Registrati** con la tua email.
2. Neon → SQL Editor → apri `database/make-admin.sql`, cambia l'email, Run.
3. Apri `/admin.html` e accedi: ora puoi pubblicare prodotti.

## 6. Prova
Pubblica un prodotto con una foto, poi fai un ordine di prova dal negozio (anche da telefono).
