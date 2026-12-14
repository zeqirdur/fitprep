# Usability-Test – Testplan

Grundlage für README Kapitel 3.5 «Validate». Vorlage gemäss Übung «Usability Evaluation» (Woche 14).

## Getestete Version
- **Commit:** `b521ad2` (Branch [`evaluation-v0.1`](https://github.com/zeqirdur/fitprep/tree/evaluation-v0.1), eingefroren)
- **App:** https://fitprep-zeqirdur.netlify.app (Stand des Tags)
- _Nach dem Test ergänzen: In Netlify unter «Deploys» den verwendeten Deploy öffnen und den **Permalink** (eindeutige URL dieses Deploys) hier und im README eintragen._

## Ziele der Prüfung (Fragestellungen)
| Nr. | Fragestellung | Aufgabe |
|---|---|---|
| F1 | Können Erstnutzer:innen den Einstieg (6 Fragen) ohne Hilfe abschliessen? Sind die Begriffe (z. B. «Meal Prep», Trainingstage, Kocherfahrung) verständlich? | A1 |
| F2 | Ist das berechnete Kalorienziel auffindbar und nachvollziehbar (Ruhetag vs. Trainingstag)? | A2 |
| F3 | Können Nutzer:innen eine gegessene Mahlzeit festhalten? Ist klar, wie das geht und was sich danach ändert («Heute gegessen»)? | A3 |
| F4 | Können Nutzer:innen ein eigenes Rezept erfassen? Helfen die Fehlermeldungen? | A4 |
| F5 | Ist die Navigation klar (Wochentage, Einkaufsliste, Profil)? | A5, A6 (Zusatz) |

## Vorgehen
- **Moderiert, on-site** (Kleinklasse Prototyping, Woche 14), Testleiter sitzt neben der Testperson.
- **Thinking aloud:** Die Testperson spricht laut aus, was sie denkt und sucht.
- **Gerät:** Smartphone oder Laptop mit der deployten App; pro Testperson ein **neues privates Browserfenster** (damit sie beim Willkommen-Screen startet).
- **Aufgaben:** schriftlich (Testaufgaben-Blatt), liegen der Testperson während des ganzen Tests vor.
- **Dauer:** ca. 10 Minuten pro Test (A1–A4 Pflicht, A5–A6 falls Zeit).
- **Protokoll:** Beobachtungstabelle pro Aufgabe + Feedback Grid, danach Issue-Liste (`auswertung.md`).

## Stichprobe
- Mindestens **2 Mitstudierende** (Wirtschaftsinformatik, ZHAW), die den Prototyp vorher nicht kannten.
- Anonymisiert als **TP1, TP2, …** (keine Namen im Repository).
- _Nach dem Test ergänzen: Anzahl, kurzes Profil (z. B. treibt Sport ja/nein, kocht selbst ja/nein, nutzt Fitness-/Ernährungs-Apps ja/nein)._

## Kennzahlen pro Aufgabe
| Kennzahl | Erfassung |
|---|---|
| Erfolg | ✓ selbständig gelöst · ◐ mit Hilfe gelöst · ✗ nicht gelöst |
| Zeit | grob in Minuten:Sekunden (Stoppuhr Handy) |
| Umwege | Anzahl Fehlklicks / falsche Seiten |
| Einfachheit | Testperson bewertet nach der Aufgabe: «Wie einfach war das?» 1 = sehr schwierig … 7 = sehr einfach |

## Bekannte Lücken des Prototyps (nicht testen)
- «Zuhause» und «Fortschritt» zeigen «In Arbeit».
- «Rezept tauschen» ist noch nicht umgesetzt.
- Einkaufsliste kann noch nicht abgehakt werden.
→ Wenn die Testperson dort landet: notieren (Hinweis auf Erwartung!) und freundlich zurückführen.

## Dateien
- `testaufgaben.md` – Aufgaben für die Testpersonen
- `leitfaden.md` – Ablauf, Fragen nach jeder Aufgabe, Abschlussinterview
- `protokolle/` – anonymisierte Protokolle (TP1, TP2, …)
- `auswertung.md` – Issue-Liste mit Schweregrad und Empfehlungen
- `FitPrep_Usability-Test_Material.pdf` – Druckversion (Aufgaben, Leitfaden, Protokollbögen)
