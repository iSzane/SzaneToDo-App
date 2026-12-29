// Theme vom letzten Start sofort setzen, bevor React lädt (die Einstellungen aus der Datenbank kommen erst später).
// Eigene Datei statt Inline-Skript, weil die Content-Security-Policy im Build nur Skripte aus der App erlaubt.
try {
  var t = JSON.parse(localStorage.getItem('szanetodo.theme') || 'null')
  if (t && (t.theme === 'standard' || t.theme === 'essenz') && /^#[0-9a-f]{6}$/i.test(t.accent) && /^#[0-9a-f]{6}$/i.test(t.second) && /^#[0-9a-f]{6}$/i.test(t.app)) {
    var r = document.documentElement
    r.dataset.theme = t.theme
    r.style.setProperty('--color-accent', t.accent)
    r.style.setProperty('--color-accent-2', t.second)
    if (/^#[0-9a-f]{6}$/i.test(t.ink)) r.style.setProperty('--color-accent-ink', t.ink)
    document.querySelector('meta[name="theme-color"]').setAttribute('content', t.app)
  }
} catch (e) {}
