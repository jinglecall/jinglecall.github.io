/* Schickt das Kontaktformular an die Empfangsstelle (kontakt.gs). Vor dem Absenden wird nichts übertragen. */
(function () {
  var f = document.getElementById('formular'); if (!f) return;
  var en = document.documentElement.lang === 'en', s = f.querySelector('[role=status]'), b = f.querySelector('button');
  f.hidden = false;
  function melde(t, art) { s.textContent = t; s.className = art; }
  f.addEventListener('submit', function (e) {
    e.preventDefault(); if (b.disabled) return;
    b.disabled = true; melde(en ? 'Sending …' : 'Wird gesendet …', '');
    var d = { lang: en ? 'en' : 'de' }; ['name', 'mail', 'text', 'web'].forEach(function (k) { d[k] = f.elements[k].value; });
    var stopp = new AbortController(), t = setTimeout(function () { stopp.abort(); }, 20000);
    fetch(f.dataset.an, { method: 'POST', body: JSON.stringify(d), signal: stopp.signal, credentials: 'omit' }) // text/plain, sonst lehnt Google die Vorabfrage ab
      .then(function (r) { return r.ok ? r.text() : ''; })
      .then(function (r) {
        if (r.trim() !== 'ok') throw 0;
        f.reset(); melde(en ? 'Thank you, your message has been sent. We will reply by email.' : 'Danke, deine Nachricht ist verschickt. Wir antworten dir per E-Mail.', 'gut');
      })
      .catch(function () { melde(en ? 'That did not work. Your text is still here. Please try again or write to jinglecall.app@gmail.com.' : 'Das hat nicht geklappt. Dein Text ist noch da. Versuch es noch einmal oder schreib an jinglecall.app@gmail.com.', 'schlecht'); })
      .then(function () { clearTimeout(t); b.disabled = false; });
  });
})();
