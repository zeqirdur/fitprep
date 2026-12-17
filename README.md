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

## 3.5 Validate – Usability-Evaluation
- **Getestete Version:** Commit `b521ad2`, eingefroren als Branch [`evaluation-v0.1`](https://github.com/zeqirdur/fitprep/tree/evaluation-v0.1); getestet auf https://fitprep-zeqirdur.netlify.app (Stand dieses Commits).
- **Ziele der Prüfung:**
  - F1: Können Erstnutzer:innen den Einstieg (6 Fragen) ohne Hilfe abschliessen? Sind die Begriffe verständlich?
  - F2: Ist das Kalorienziel auffindbar und nachvollziehbar (Ruhetag vs. Trainingstag)?
  - F3: Können Nutzer:innen eine gegessene Mahlzeit festhalten?
  - F4: Können Nutzer:innen ein eigenes Rezept erfassen?
  - F5: Ist die Navigation klar (Wochentage, Einkaufsliste, Profil)?
- **Vorgehen:** Moderierter Test vor Ort (Kleinklasse Prototyping, 16.12.2026, ca. 15:30), Thinking aloud, ca. 10 Minuten pro Person, Aufgaben schriftlich; Protokoll mit Beobachtungstabelle (Erfolg, Zeit, Einfachheit 1–7). Ablauf und Fragen: [`docs/evaluation/leitfaden.md`](docs/evaluation/leitfaden.md).
- **Stichprobe:** 2 Mitstudierende (Wirtschaftsinformatik, ZHAW), die den Prototyp vorher nicht kannten; anonymisiert als TP1 und TP2.
- **Aufgaben/Szenarien:** Ausgangslage «Kampfsportler:in, Muskelaufbau, Laktose, kocht gern vor» mit 4 Pflicht- und 2 Zusatzaufgaben: [`docs/evaluation/testaufgaben.md`](docs/evaluation/testaufgaben.md).
- **Kennzahlen & Beobachtungen:**
  - Pflichtaufgaben A1–A4: **8 von 8 gelöst (100 %)**, ohne Hilfe.
  - Zusatzaufgabe A5 (Einkaufsliste): **1 von 2 gelöst** (TP1 erst nach Ausblenden der Netlify-Einblendung). A6 (Trainingstag ändern): 2 von 2.
  - Einfachheit (TP1): A1 = 5, A2 = 6, A3 = 4, A4 = 5, A5 = 4, A6 = 7. Am langsamsten war A3 «Mahlzeit festhalten» (3 min).
  - Qualitativ: Beide fanden die Idee sehr praktisch, Übersicht und Bedienung gut, die Gestaltung «sauber und professionell». Einrichten «klar und übersichtlich»; Mein Plan nach dem Abhaken «leicht zu viele Daten»; auf dem Handy überdeckt eine Netlify-Einblendung die Navigation (Tab «Einkauf» erst nach «Ausblenden» antippbar); die Einkaufsliste wird für «noch in Arbeit» gehalten.
- **Nachweise:**
  - Protokolle: [`TP1`](docs/evaluation/protokolle/TP1.md) (inkl. [ausgefülltes Formular](docs/evaluation/protokolle/TP1_Protokoll_ausgefuellt.pdf)), [`TP2`](docs/evaluation/protokolle/TP2.md)
  - Auswertung mit Issue Map und Schweregraden: [`docs/evaluation/auswertung.md`](docs/evaluation/auswertung.md)
  - Testplan: [`docs/evaluation/testplan.md`](docs/evaluation/testplan.md)
  - Zeitablauf: Protokolle und Notizen entstanden am Testtag (16.12.2026); übertragen und ausgewertet am 17.12.2026 (am Testtag fand zusätzlich eine Prüfung statt).
- **Zusammenfassung der Resultate:** Der Hauptworkflow und das Erfassen eigener Rezepte funktionieren: Beide Testpersonen haben alle Pflichtaufgaben ohne Hilfe gelöst. Das grösste Problem ist die Einkaufsliste: Eine Testperson fand sie erst nach dem Wegklicken einer Netlify-Einblendung, die andere hielt sie für unfertig. Gewünscht werden freie Einträge (z. B. Proteinshake) und das Erfassen von spontanem Training.
- **Abgeleitete Verbesserungen (priorisiert):**
  1. Einkaufsliste fertigstellen und auffindbar machen (abhaken, kein Zwischenstand-Hinweis, Link aus «Mein Plan»).
  2. Freie Einträge für Kalorien und Protein – macht «Heute gegessen» realistisch.
  3. Spontanes Training erfassen, Tagesziel passt sich an.
  4. «Mein Plan» entschlacken und Rückmeldung nach dem Abhaken.

  Bewusst nicht umgesetzt: die Netlify-Einblendung auf dem Handy. Sie stammt vom Hosting-Anbieter und ist im Free-Plan gesperrt, nur mit kostenpflichtigem Plan abschaltbar (selbst geprüft am 17.12.2026: [Screenshot](docs/evaluation/nachweise/netlify-badge-gesperrt.png); [Netlify-Doku](https://docs.netlify.com/manage/projects/powered-by-netlify-badge/)). Besucher können sie über «Hide this badge» ausblenden; nach Rücksprache mit dem Dozenten unproblematisch.

  Umgesetzte Verbesserungen werden in Kapitel 4 dokumentiert.

## KI-Einsatz
Siehe `docs/ki-einsatz.md` (wird für die Schlussabgabe zu Kapitel 6 ausgebaut).
