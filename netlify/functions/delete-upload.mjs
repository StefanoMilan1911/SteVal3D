// Cancella dal bucket le foto indicate (solo admin, solo file nostri con nome valido).
import { DeleteObjectCommand } from '@aws-sdk/client-s3';
import { json, bucket, publicBase, s3, requireAdmin, configured } from '../lib/shared.mjs';

const KEY = /^[0-9a-f-]{36}\.(jpg|png|webp|gif)$/;

export default async (req) => {
  if (req.method !== 'POST') return json(405, { error: 'method not allowed' });
  if (!configured()) return json(500, { error: 'server not configured' });
  if (!(await requireAdmin(req))) return json(403, { error: 'forbidden' });
  let body; try { body = await req.json(); } catch { return json(400, { error: 'bad request' }); }
  const urls = Array.isArray(body && body.urls) ? body.urls.slice(0, 20) : [];
  const prefix = publicBase() + '/';
  const keys = urls.filter((u) => typeof u === 'string' && u.startsWith(prefix)).map((u) => u.slice(prefix.length)).filter((k) => KEY.test(k));
  const client = s3();
  for (const k of keys) await client.send(new DeleteObjectCommand({ Bucket: bucket(), Key: k }));
  return json(200, { deleted: keys.length });
};
