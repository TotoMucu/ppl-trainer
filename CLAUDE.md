# Hinweise für Änderungen

- Bei jeder Änderung an der App `sw.js` VERSION erhöhen.
- Bei jeder Änderung auch die Anleitung anpassen: Text in `docs/anleitung.html` aktualisieren,
  dann lokal `python3 -m http.server 8766` starten und `node docs/build.js` ausführen.
  Das erzeugt neue Bildschirmfotos in `docs/img/` und `anleitung.pdf` mit der aktuellen Versionsnummer.
  Beides mit committen.
- Texte auf Deutsch (Schweiz, «ss» statt «ß»).
- Jede neue Version in `docs/aenderungen.json` oben eintragen (Versionsnummer wie in `sw.js`, Datum, kurze Punkte).
  Punkte, die mit «Fehler» beginnen, erscheinen als BEHOBEN, mit «Anleitung» als ANLEITUNG, alle anderen als NEU.
  Das PDF zeigt diese Liste auf Seite 2 («Neu in Version …») und frühere Versionen am Ende.
