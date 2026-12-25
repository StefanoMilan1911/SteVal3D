// Mostra la versione IT o EN dell'informativa in base alla lingua scelta nel sito
(function () {
  let l = 'it';
  try {
    const q = new URLSearchParams(location.search).get('lang');
    const s = localStorage.getItem('steval_lang');
    l = q === 'en' || q === 'it' ? q : s === 'en' ? 'en' : 'it';
  } catch {}
  function show(x) {
    document.documentElement.lang = x;
    document.querySelectorAll('[data-l]').forEach((e) => { e.hidden = e.dataset.l !== x; });
    document.querySelectorAll('[data-lang]').forEach((b) => b.classList.toggle('on', b.dataset.lang === x));
    try { localStorage.setItem('steval_lang', x); } catch {}
  }
  document.querySelectorAll('[data-lang]').forEach((b) => b.addEventListener('click', () => show(b.dataset.lang)));
  show(l);
})();
