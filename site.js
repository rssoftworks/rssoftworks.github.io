// Sprache: Englisch zuerst, Deutsch per Knopf. Wahl wird nur im Browser gespeichert.
(function () {
  const root = document.documentElement;
  let lang = '';
  try { lang = localStorage.getItem('rs-lang') || ''; } catch (e) { lang = ''; }
  if (lang !== 'de' && lang !== 'en') lang = 'en';
  root.dataset.lang = lang;
  root.lang = lang;
  window.setLang = function (l) {
    root.dataset.lang = l;
    root.lang = l;
    try { localStorage.setItem('rs-lang', l); } catch (e) { /* egal */ }
  };
})();
