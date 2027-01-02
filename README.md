# PPL Trainer

Krafttrainings-App fürs iPhone. Sie läuft im Browser, ohne Konto und auch offline.

- Mehrere Programme mit eigenem Namen, speicherbar und jederzeit wählbar
- Programm frei zusammenstellbar: Trainingstage, Übungen, Sätze, Pausen, Notizen, Technik-Hinweise
- Pro Übung automatische Steigerung (6–10 Wdh., dann Gewicht) oder manuell
- Pausentimer mit gesprochenem Countdown
- Verlauf, Diagramme, Rekorde, Backup

## Installation auf dem iPhone

1. Die Adresse der App in **Safari** öffnen.
2. Teilen › **Zum Home-Bildschirm**.

Die Daten liegen nur auf dem jeweiligen iPhone. Jede Person hat ihr eigenes Programm.
Mehr › Backup speichern sichert sie als Datei.

## Neue Version veröffentlichen

In `sw.js` den Wert von `VERSION` erhöhen, dann committen und pushen.
Beim nächsten Öffnen erscheint auf den iPhones «Neue Version verfügbar».

## Anleitung (PDF)

`anleitung.pdf` wird unter «Mehr» geöffnet. Quelle: `docs/anleitung.html`, Bilder in `docs/img/`.
Bei **jeder** Änderung an der App die Anleitung mit anpassen und neu erzeugen:

```
python3 -m http.server 8766 &
node docs/build.js      # macht neue Bildschirmfotos und anleitung.pdf
```
