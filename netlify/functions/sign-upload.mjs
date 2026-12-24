// Dà all'admin un link temporaneo (5 minuti) per caricare UNA foto sul bucket. Il nome del file lo sceglie il server.
import { PutObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import { randomUUID } from 'node:crypto';
import { json, bucket, publicBase, s3, requireAdmin, configured } from '../lib/shared.mjs';

const EXT = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'image/gif': 'gif' };

export default async (req) => {
  if (req.method !== 'POST') return json(405, { error: 'method not allowed' });
  if (!configured()) return json(500, { error: 'server not configured' });
  if (!(await requireAdmin(req))) return json(403, { error: 'forbidden' });
  let body; try { body = await req.json(); } catch { return json(400, { error: 'bad request' }); }
  const ext = EXT[body && body.contentType];
  if (!ext) return json(400, { error: 'file type not allowed' });
  const key = `${randomUUID()}.${ext}`;
  const uploadUrl = await getSignedUrl(
    s3(),
    new PutObjectCommand({ Bucket: bucket(), Key: key, ContentType: body.contentType }),
    { expiresIn: 300 },
  );
  return json(200, { uploadUrl, publicUrl: `${publicBase()}/${key}` });
};
