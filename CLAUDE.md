# Hinweise für Änderungen

- Bei jeder Änderung an der App `sw.js` VERSION erhöhen. Der Programmcode steht in `app.js`.
- Bei jeder Änderung auch die Anleitung anpassen: Text in `docs/anleitung.html` aktualisieren,
  dann lokal `python3 -m http.server 8766` starten und `node docs/build.js` ausführen.
  Das erzeugt neue Bildschirmfotos in `docs/img/` und `anleitung.pdf` mit der aktuellen Versionsnummer.
  Beides mit committen.
- Texte auf Deutsch (Schweiz, «ss» statt «ß»).
- Jede neue Version in `docs/aenderungen.json` oben eintragen (Versionsnummer wie in `sw.js`, Datum, kurze Punkte).
  Punkte, die mit «Fehler» beginnen, erscheinen als BEHOBEN, mit «Anleitung» als ANLEITUNG, alle anderen als NEU.
  Das PDF zeigt diese Liste auf Seite 2 («Neu in Version …») und frühere Versionen am Ende.

## Sicherheit (nicht aufweichen)

- Programmcode steht in `app.js`, nicht inline in `index.html`. Die Content-Security-Policy in `index.html`
  erlaubt nur eigene Skripte (`script-src 'self'`). Keine Inline-Skripte, keine `on…=`-Attribute, kein `eval`.
- Keine externen Quellen (CDNs, Google Fonts, Analytics). Schriften liegen in `fonts/`.
- Jeder Text aus Daten wird vor dem Einfügen ins HTML mit `esc()` behandelt.
- Neue Felder im Zustand `S` oder in Sitzungen `H` immer auch in `cleanS()` bzw. `cleanH()` in `app.js` aufnehmen,
  mit Typ- und Längenprüfung. Sonst gehen sie beim Laden verloren.
- Neue Dateien, die offline nötig sind, in `SHELL` in `sw.js` eintragen.
