// SteVal backend: Neon (login + database via Data API) + foto su Neon Object Storage.
// Espone window.STEVAL_SB con la stessa forma che usava Supabase: .auth.*, .from(...)
// e due helper per le foto: uploadPhoto(file) e deletePhotos(urls).
(function () {
  const cfg = window.STEVAL || {};
  let sb = null;
  if (cfg.NEON_AUTH_URL && cfg.NEON_DATA_API_URL && window.NeonJS) {
    const N = window.NeonJS;
    sb = N.createClient({
      auth: { url: cfg.NEON_AUTH_URL, adapter: N.SupabaseAuthAdapter(), allowAnonymous: true },
      dataApi: { url: cfg.NEON_DATA_API_URL },
    });

    const fn = async (name, body) => {
      const { data } = await sb.auth.getSession();
      const token = data && data.session && data.session.access_token;
      if (!token) throw new Error('not logged in');
      const r = await fetch('/.netlify/functions/' + name, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
        body: JSON.stringify(body),
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j.error || ('HTTP ' + r.status));
      return j;
    };

    // Carica una foto: la funzione server controlla che sei admin e ti dà un link temporaneo di upload
    sb.uploadPhoto = async (file) => {
      const j = await fn('sign-upload', { contentType: file.type });
      const put = await fetch(j.uploadUrl, { method: 'PUT', headers: { 'Content-Type': file.type }, body: file });
      if (!put.ok) throw new Error('upload failed (' + put.status + ')');
      return j.publicUrl;
    };
    sb.deletePhotos = (urls) => fn('delete-upload', { urls });
  }
  window.STEVAL_SB = sb;
})();
