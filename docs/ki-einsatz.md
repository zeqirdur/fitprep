# KI-Einsatz – laufende Notizen

Grundlage für Kapitel 6 «KI-Deklaration» der README. Laufend ergänzen – in eigenen Worten.

## Eingesetzte Tools und Modelle
| Tool | Modell | Wofür |
|---|---|---|
| Claude (claude.ai, Agent mit Code-Ausführung) | Claude Opus 5.5 | Planung, Grundgerüst der App, Tests, Dokumentationsvorlagen |
| GitHub Copilot Student | automatische Modellwahl | (falls eingesetzt ergänzen) |

## Protokoll

### 01.12.2026 – Zwischenabgabe (Übung 11)
**Was die KI gemacht hat (Fakten):**
- SvelteKit-Projekt aufgesetzt, Struktur nach `AGENTS.md`.
- Hauptworkflow umgesetzt: Willkommen → Fragebogen (6 Fragen) → «Plan ist bereit» → Mein Plan → Rezept → «Gekocht».
- Rezepte-Übersicht, Formular «Neues Rezept» mit serverseitiger Validierung, Profilseite, Einkaufsliste (Lesemodus).
- Regelbasierte Planlogik (Kalorienbedarf nach Mifflin-St Jeor, +300 kcal an Trainingstagen) mit Unit-Tests.
- 29 einfache Beispielrezepte erstellt (eigene Texte, keine kopierten Rezepte).
- Design aus meinem Figma-Mockup übernommen (`docs/mockup/`).

**Was ich gemacht / entschieden habe:**
- Idee, Anforderungen, Fragebogen-Inhalte, Mockup (Übung 9/10).
- Entscheid: kein Login, stattdessen anonyme ID pro Browser (damit Tester sich nicht gegenseitig überschreiben).
- Entscheid: zusätzliche Screens Willkommen, «Plan bereit», Profil.
- MongoDB Atlas und Netlify eingerichtet und Deployment getestet.
- _(ergänzen: was ich selbst geprüft/getestet habe, was nicht gepasst hat, was ich geändert haben will)_

**Reflexion (in eigenen Worten ergänzen):**
- Was hat gut funktioniert?
- Was hat nicht funktioniert / wo musste ich korrigieren?
- Was mache ich beim nächsten Schritt anders?
