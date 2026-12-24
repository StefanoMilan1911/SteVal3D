-- SteVal: rende ADMIN il tuo account. Eseguilo UNA volta nel SQL Editor di Neon,
-- DOPO esserti registrato sul sito (con la tua email) e dopo aver eseguito schema.sql.
-- Cambia l'email qui sotto (cerca TUA-EMAIL@esempio.com).
do $$
declare n int;
begin
  insert into public.admins (user_id)
  select id::text from neon_auth."user" where lower(email) = lower('TUA-EMAIL@esempio.com')
  on conflict do nothing;
  get diagnostics n = row_count;
  if n = 0 then
    raise exception 'Utente non trovato (o già admin): registrati prima sul sito con quell''email.';
  end if;
end $$;
