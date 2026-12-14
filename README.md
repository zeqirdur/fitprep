# FitPrep

Sportorientierte Essensplanung: Fragebogen ausfüllen, persönlichen Wochenplan erhalten, Rezepte kochen und abhaken.
Prototyp im Modul Prototyping (ZHAW) – Duran Zeqiri.

> **Hinweis:** Diese README ist ein Zwischenstand. Für die Schlussabgabe wird der Inhalt der Moodle-Vorlage übernommen und ergänzt.

## Links
- **App (Netlify):** _wird nach dem Deployment ergänzt_
- **Mockup (Figma):** https://www.figma.com/proto/KeHpvvfPFkk0fkh0BtTLWQ/FitPrep-Mockup?node-id=4-99&starting-point-node-id=4%3A99

## Hauptworkflow (Zwischenabgabe)
1. **Willkommen** → «Los geht's»
2. **Fragebogen** (6 Fragen: Ziel, Körperdaten, Sport & Trainingstage, Kocherfahrung, Ernährung, Kochstil)
3. **«Dein Plan ist bereit»** – zeigt das berechnete Kalorienziel
4. **Mein Plan** – Wochentage, Kalorienfortschritt, 4 Mahlzeiten pro Tag
5. **Rezept** öffnen → **«Gekocht»** → Mahlzeit ist abgehakt ✓

Weitere Funktionen: Rezepte-Übersicht (Alle/Eigene), **eigenes Rezept erfassen** (mit Validierung) und löschen,
Profil (Angaben ändern, neuen Plan erstellen, Daten löschen), Einkaufsliste aus dem Plan.

## Stand / Nächste Schritte
| Bereich | Stand |
|---|---|
| Hauptworkflow, Rezepte erfassen, Profil | ✅ umgesetzt |
| Einkaufsliste | Liste aus dem Plan ✅ – Abhaken folgt |
| Rezept tauschen | geplant (Erweiterung) |
| Was habe ich zuhause? | geplant (Erweiterung) |
| Fortschritt mit Diagramm | geplant (Erweiterung) |

## Lokal starten
```bash
npm install
cp .env.example .env   # MongoDB-Link eintragen (ohne .env läuft ein temporärer Speicher)
npm run dev
```
Voraussetzung: Node.js 22.17 oder neuer. Tests: `npm run test` · Typen: `npm run check`

## Technik
SvelteKit 3 (Svelte 5), TypeScript, MongoDB Atlas, Vitest, Netlify. Kein Login: jeder Browser erhält eine anonyme ID (Cookie).
Der Plan wird regelbasiert berechnet (`src/lib/plan.ts`), ohne KI.

## Usability-Test (Woche 14)
Testplan, Testaufgaben, Leitfaden und Protokollvorlagen: [`docs/evaluation/`](docs/evaluation/testplan.md).
Getestete Version: Commit `b521ad2` (Branch `evaluation-v0.1`).

## KI-Einsatz
Siehe `docs/ki-einsatz.md` (wird für die Schlussabgabe zu Kapitel 6 ausgebaut).
