// Codice condiviso dalle funzioni server (sta fuori da functions/ perché non è una funzione).
import { S3Client } from '@aws-sdk/client-s3';

export const json = (status, body) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });

export const bucket = () => process.env.S3_BUCKET || 'products';

// Indirizzo pubblico delle foto: https://<endpoint>/<bucket>/<file>
export const publicBase = () =>
  (process.env.PUBLIC_STORAGE_BASE || `${process.env.S3_ENDPOINT}/${bucket()}`).replace(/\/+$/, '');

export const s3 = () =>
  new S3Client({
    region: process.env.S3_REGION || 'eu-central-1',
    endpoint: process.env.S3_ENDPOINT,
    forcePathStyle: true,
    credentials: { accessKeyId: process.env.S3_ACCESS_KEY_ID, secretAccessKey: process.env.S3_SECRET_ACCESS_KEY },
  });

// Chi chiama deve essere un admin: giriamo il suo token al Data API di Neon,
// che applica le regole del database (la tabella "admins" la vede solo l'interessato).
export async function requireAdmin(req) {
  const m = /^Bearer (.+)$/.exec(req.headers.get('authorization') || '');
  if (!m) return false;
  try {
    const r = await fetch(`${process.env.NEON_DATA_API_URL}/admins?select=user_id`, {
      headers: { Authorization: `Bearer ${m[1]}`, Accept: 'application/json' },
    });
    if (!r.ok) return false;
    const rows = await r.json();
    return Array.isArray(rows) && rows.length > 0;
  } catch {
    return false;
  }
}

export const configured = () =>
  ['NEON_DATA_API_URL', 'S3_ENDPOINT', 'S3_ACCESS_KEY_ID', 'S3_SECRET_ACCESS_KEY'].every((k) => process.env[k]);
