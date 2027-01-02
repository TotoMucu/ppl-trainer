# Hinweise für Änderungen

- Bei jeder Änderung an der App `sw.js` VERSION erhöhen.
- Bei jeder Änderung auch die Anleitung anpassen: Text in `docs/anleitung.html` aktualisieren,
  dann lokal `python3 -m http.server 8766` starten und `node docs/build.js` ausführen.
  Das erzeugt neue Bildschirmfotos in `docs/img/` und `anleitung.pdf` mit der aktuellen Versionsnummer.
  Beides mit committen.
- Texte auf Deutsch (Schweiz, «ss» statt «ß»).
