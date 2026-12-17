# Auswertung Usability-Test

Grundlage: [`protokolle/TP1.md`](protokolle/TP1.md), [`protokolle/TP2.md`](protokolle/TP2.md). Getestet am 16.12.2026 (ca. 15:30), Version `b521ad2`.

> **Hinweis zum Zeitablauf:** Die Protokolle und Notizen entstanden am Testtag (16.12.2026; das ausgefüllte Formular trägt laut Metadaten das Änderungsdatum 16.12.2026, 15:55). Weil am selben Tag eine Prüfung stattfand, wurden sie erst am 17.12.2026 ins Repository übertragen und ausgewertet. Daher stammen die zugehörigen Commits vom 17.12.

## Kennzahlen
n = 2. Zeit und Einfachheit wurden nur bei TP1 als Zahlen notiert. Die Einfachheit bei TP2 war laut Testleiter «relativ ähnlich, fast identisch» zu TP1 (keine Einzelwerte notiert).

| Aufgabe | Gelöst | Zeit (TP1) | Einfachheit (TP1, 1–7) |
|---|---|---|---|
| A1 Einrichten | 2/2 | 2 min | 5 |
| A2 Kalorienziel Trainingstag | 2/2 | 1 min | 6 |
| A3 Mittagessen festhalten | 2/2 | 3 min | 4 |
| A4 Eigenes Rezept | 2/2 | – | 5 |
| A5 Gemüse für die Woche (Zusatz) | **1/2** ¹ | – | 4 |
| A6 Montag als Trainingstag (Zusatz) | 2/2 | 2 min | 7 |

**Pflichtaufgaben A1–A4: 8 von 8 gelöst (100 %).** Zusatzaufgabe A5 hat nur TP1 gelöst, und erst nachdem die Netlify-Einblendung ausgeblendet war.

¹ TP1: im Formular zuerst «nein», gelöst nach Ausblenden der Netlify-Einblendung (Nachtrag im Protokoll).

## Issue Map (nach Arbeitsschritt)
Schweregrad nach Nielsen: 0 = kein Problem · 1 = kosmetisch · 2 = klein · 3 = gross · 4 = Katastrophe

| Nr. | Ort (Arbeitsschritt / Screen) | Problem | Ursache (vermutet) | Empfehlung | Aufgabe | Schweregrad | Testperson(en) | Entscheid |
|---|---|---|---|---|---|---|---|---|
| I1 | Navigation unten, Smartphone | Ein Hinweis «powered by Netlify» unten rechts überdeckt die Navigation; der Tab «Einkauf» lässt sich erst antippen, nachdem man die Einblendung über «Ausblenden» wegklickt. | Einblendung des Hosting-Anbieters Netlify, nicht Teil der App | Keine Änderung: Die Einstellung ist im Free-Plan gesperrt («This feature is available on paid plans», selbst geprüft am 17.12.2026, [Screenshot](nachweise/netlify-badge-gesperrt.png), [Netlify-Doku](https://docs.netlify.com/manage/projects/powered-by-netlify-badge/)). Besucher können den Badge über «Hide this badge» ausblenden; laut Rücksprache mit dem Dozenten unproblematisch. In einem echten Produkt: Hosting ohne Einblendung wählen. | A5 | 2 | TP1 | Nichts ändern (begründet) |
| I2 | Einkaufsliste | Die Einkaufsliste wird nicht gefunden bzw. als «noch nicht vorhanden / in Arbeit» wahrgenommen. | Hinweis «Zwischenstand: Artikel abhaken folgt …» auf der Seite; daneben zwei Tabs mit «In Arbeit»; zusätzlich I1 | Einkaufsliste fertigstellen (abhaken), Zwischenstand-Hinweis entfernen, Zugang auch direkt aus «Mein Plan» | A5 | 3 | TP1, TP2 | Ändern (hoch) |
| I3 | Mein Plan | Nach dem Abhaken «leicht zu viele Daten»; langsamste Pflichtaufgabe (3 min, Einfachheit 4). | Viele Zahlen gleichzeitig (Kalorien, Makros, 4 Karten mit kcal/min/Schwierigkeit) | Übersicht entschlacken, nach dem Abhaken kurz bestätigen (z. B. «+680 kcal») | A3 | 2 | TP1 | Ändern (tief) |
| I4 | Einkaufsliste (Konzept) | TP1 findet die Einkaufsliste «überflüssig». | Einzelmeinung; Nutzen evtl. erst beim echten Einkauf sichtbar | Weiter beobachten, keine Änderung allein deshalb | A5 | 1 | TP1 | Nichts ändern |

## Neue Anforderungen (Ideen der Testpersonen)
| Nr. | Anforderung | Quelle | Priorität |
|---|---|---|---|
| R1 | **Freie Einträge ausserhalb des Plans:** Kalorien und Protein selbst erfassen (z. B. Proteinshake, Döner unterwegs) | TP2 | hoch – ohne das bleibt «Heute gegessen» unvollständig |
| R2 | **Spontanes Training erfassen:** zusätzliches Training (z. B. Fussball, Wandern) eintragen, Tagesziel passt sich an | TP2 | mittel |

## Positive Beobachtungen
- Einrichten, Kalorienziel, Mahlzeit festhalten und Rezept erfassen wurden von beiden ohne Hilfe gelöst («klar und übersichtlich», «schnell zurechtgefunden»).
- Kalorienziel «interessant und gut zum verfolgen»; Rezept erfassen «benutzerfreundlich».
- Trainingstage ändern über das Profil: Einfachheit 7, «mega praktisch und guter Überblick».
- Mündlich (beide): Idee sehr positiv aufgenommen und als sehr praktisch empfunden; Übersicht und Bedienungsfreundlichkeit gut; Gestaltung «sauber und professionell».

## Zusammenfassung
Der Hauptworkflow (Einrichten → Plan → Mahlzeit festhalten) und das Erfassen eigener Rezepte funktionieren: Beide Testpersonen haben alle Pflichtaufgaben ohne Hilfe gelöst. Das grösste Problem ist die Einkaufsliste: Nur eine Testperson hat sie gefunden, und erst nachdem eine Netlify-Einblendung auf dem Handy weggeklickt war; die andere hielt sie für unfertig. Die Testpersonen wünschen sich mehr Flexibilität beim Erfassen (freie Einträge, spontanes Training).

## Abgeleitete Verbesserungen (priorisiert)
1. **Einkaufsliste fertigstellen und auffindbar machen** (I2) – abhakbar, ohne Zwischenstand-Hinweis, Link aus «Mein Plan». **Umgesetzt am 17.12.2026**, siehe [README 4.1.1](../../README.md#411-einkaufsliste-zum-abhaken-erreichbar-aus-mein-plan).
2. **Freie Einträge** für Kalorien und Protein (R1) – macht die Tagesübersicht realistisch.
3. **Spontanes Training** erfassen mit angepasstem Tagesziel (R2).
4. **«Mein Plan» entschlacken** und Rückmeldung nach dem Abhaken (I3).

Bewusst nicht umgesetzt: I1 (Netlify-Einblendung) – Einblendung des Hosting-Anbieters; im Free-Plan gesperrt, nur mit kostenpflichtigem Plan abschaltbar (selbst geprüft, [Screenshot](nachweise/netlify-badge-gesperrt.png), [Netlify-Doku](https://docs.netlify.com/manage/projects/powered-by-netlify-badge/)); Besucher können sie ausblenden; nach Rücksprache mit dem Dozenten unproblematisch.

## Konzept: auf dem richtigen Weg?
Ja. Der Kern – persönlicher Plan aus dem Fragebogen, Mahlzeiten abhaken, eigene Rezepte – wurde verstanden und positiv bewertet. Die Rückmeldungen verschieben den Fokus leicht: Neben dem Plan wollen Nutzer:innen auch erfassen, was sie *ausserhalb* des Plans essen und trainieren. Das ergänzt das Konzept, statt es zu ändern.

## Grenzen der Evaluation
Nur zwei Testpersonen, beide Mitstudierende (nicht zwingend die Zielgruppe Sportler:innen); bei TP2 keine Zeitwerte und keine einzelnen Einfachheitswerte; Feedback Grid und Abschlussinterview wurden nicht ausgefüllt, mündliche Rückmeldungen wurden am Testtag notiert und am Folgetag übertragen. Die Ergebnisse sind deshalb Hinweise, keine gesicherten Aussagen.
