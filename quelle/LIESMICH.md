# Lesbarer Quellcode

Hier liegt die lesbare Fassung aller Spiele. Die Dateien im Hauptordner werden daraus erzeugt, bitte nur hier ändern.

## Bauen

1. In diesem Ordner einmal `npm install`
2. `node bau.js` übersetzt alles für alte Handys (ab iOS 13.4) und schreibt es in den Hauptordner. Zum Probieren einen anderen Ordner angeben: `node bau.js /tmp/probe`
3. Bei geänderten Dateien die Nummer hinter `?v=` erhöhen, überall, wo sie verlinkt sind. Sonst laden Handys noch etwa 10 Minuten die alte Fassung.
4. `index.html` zuletzt hochladen.

## Was ist was

| Datei | Inhalt |
|---|---|
| `index.src.html` | Startseite, wird zu `index.html` |
| `alle-gegen-alle.html`, `taktlos.html`, `blitzbirne.html` | Quizspiele |
| `fragen.js`, `musik.js`, `blitz.js` | Fragen und Melodien dazu |
| `buehne.js` | Figuren am Rand, Jubel und Siegertreppchen der Quizspiele |
| `solo.js` | Computergegner der Quizspiele |
| `tisch.js`, `tisch.css` | Gemeinsamer Unterbau für alle anderen Spiele außer Turmzoff: Verbindung, Lobby, Siegerehrung |
| `zack.html`, `kanone.js` | Zack! mit Kartenkanone |
| `rausda.html` | Raus da! |
| `krakel.html`, `malwoerter.js` | Krickelkrakel |
| `werbin.html` | Wer bin ich? |
| `wuerfel.html`, `wuerfel3d.js` | Würfelbecher |
| `kapelle.html`, `lieder.js`, `klang.js`, `kapelle3d.js` | Dorfkapelle |
| `schubser.html` | Schubser |
| `triathlon.html`, `tri3d.js` | Triathlon |
| `turmzoff.html`, `turm3d.js` | Turmzoff |
| `figur.teil1.js`, `figur.teil2.js` | 3D-Figuren und Baukasten, werden zu einer `figur.js` zusammengesetzt |
| `spieler.js`, `statistik.html` | Spielerliste und Statistik |
| `bilder.js`, `bilder2.js`, `wiese.js` | Vorschaubilder und laufende Figuren der Startseite |

`statistik.js` im Hauptordner ist eine ältere Fassung von `spieler.js` und gehört nicht mehr zum Bau.
