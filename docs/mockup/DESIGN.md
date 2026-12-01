# FitPrep – Design-Vorgaben

Grundlage: eigenes Figma-Mockup (Übung 10). Die Screens liegen als PNG in diesem Ordner (`docs/mockup/`).
Das Mockup ist die Ausgangslage – Abweichungen sind erlaubt, sollen aber konsistent mit diesen Vorgaben sein.

## Grundsätze
- **Mobile first**: Design für 402 px Breite (iPhone). Auf grösseren Bildschirmen den Inhalt zentriert mit max. 480 px Breite anzeigen.
- Seitenrand links/rechts **20 px**.
- Hintergrund der Seite hellgrau, Inhalte in **weissen Karten** mit feinem Rahmen.
- **UI-Texte auf Deutsch**, Schweizer Schreibweise (ss statt ß, Apostroph als Tausendertrennzeichen: 2'400 kcal).
- Touch-Ziele mindestens **44 px** hoch.
- Farben und Schriftgrössen nur über die CSS-Variablen unten verwenden, keine festen Farbwerte in Komponenten.

## Farben (CSS-Variablen für `src/app.css`)

```css
:root {
  --color-primary: #1E7A55;        /* Hauptaktionen, aktive Auswahl, aktiver Tab */
  --color-primary-light: #E3F1EA;  /* Hintergrund ausgewählter Karten/Chips */
  --color-primary-dark: #145C3F;   /* Text auf hellgrünem Hintergrund */
  --color-training: #D9630F;       /* Trainingstage, Ziellinie im Diagramm */
  --color-training-light: #FDEBDD; /* Hinweis «Trainingstag» */
  --color-text: #1B1F1D;           /* Haupttext */
  --color-text-muted: #5D6560;     /* Zusatzinfos, inaktive Tabs */
  --color-bg: #F5F6F3;             /* Seitenhintergrund */
  --color-border: #E2E5E0;         /* Rahmen von Karten und Feldern */
  --color-error: #B42318;          /* Fehlermeldungen */
  --color-white: #FFFFFF;          /* Karten, Sekundär-Buttons */

  --radius-card: 12px;
  --radius-button: 12px;
  --radius-chip: 999px;
  --space-page: 20px;
}
```

Bedeutung: **Grün** = Hauptaktion und Auswahl, **Orange** = Training, **Rot** = Fehler.

## Schrift
Schriftart **Inter** (Google Fonts), Fallback `system-ui, sans-serif`.

| Name | Grösse | Gewicht | Verwendung |
|---|---|---|---|
| Titel Seite | 24 px | 700 | Seitentitel («Mein Plan») |
| Titel Abschnitt | 17 px | 600 | Zwischentitel («Letzte Einträge») |
| Listentitel und Button | 16 px | 600 | Button-Texte, Titel in Karten |
| Fliesstext | 15 px | 400 | normaler Text |
| Zusatzinfo | 13 px | 400 | Kleintext über/unter Titeln, Farbe `--color-text-muted` |
| Tab-Beschriftung | 11 px | 600 | Navigation unten |

## Komponenten

| Komponente | Aussehen | Zustände |
|---|---|---|
| **ButtonPrimary** | volle Breite, 52–54 px hoch, grün, weisse Schrift, Radius 12 | normal, deaktiviert (heller) |
| **ButtonSecondary** | wie Primary, aber weiss mit grünem Rahmen und grüner Schrift | normal, deaktiviert |
| **Chip** | Pille, weiss mit grauem Rahmen | aktiv: hellgrün mit grünem Rahmen und dunkelgrüner Schrift |
| **ChoiceCard** (Auswahlkarte) | weisse Karte mit Radio-Kreis links, Titel + Zusatzinfo | aktiv: hellgrüner Hintergrund, grüner Rahmen, gefüllter Kreis |
| **ListCard** (Listen-Karte) | weisse Karte, kleine graue Zeile oben, Titel darunter, Pfeil › rechts | – |
| **MealCard** (Mahlzeit-Karte) | wie ListCard, links ein Kästchen zum Abhaken; Zeilen: Mahlzeit · Gerichtname · «kcal · min · Schwierigkeit» | offen (leeres Kästchen), erledigt (grünes Kästchen mit Haken) |
| **BottomNav** (Navigation) | fixiert unten, 5 Tabs mit Icon + Beschriftung: Plan, Rezepte, Einkauf, Zuhause, Fortschritt | aktiver Tab grün, andere grau |
| **ProgressBar** | grüner Balken auf grauem Grund, abgerundet | – |
| **BottomSheet** | weisses Fenster von unten, oben abgerundet, Hintergrund abgedunkelt | – |

Icons: **Tabler Icons** (Outline-Stil), z. B. `calendar`, `chef-hat`, `list-check`, `home`, `chart-line`, `user-circle`, `chevron-left`.

## Screens (Routen-Vorschlag)

| Datei | Screen | Route | Inhalt |
|---|---|---|---|
| 01-fragebogen.png | Fragebogen | `/fragebogen` | eine Frage pro Schritt, Fortschrittsbalken «Frage X von 6», ChoiceCards, «Weiter» unten. Fragen: Ziel, Körperdaten, Sport/Trainingstage, Kocherfahrung, Unverträglichkeiten/Vorlieben, Kochstil |
| 02-mein-plan.png | Mein Plan | `/` bzw. `/plan` | Wochenleiste (Mo–So, heute grün, Trainingstage mit orangem Punkt), Hinweis-Chips, Karte «Heute gegessen» mit Kalorienbalken und Makros, 4 MealCards |
| 03-rezept.png | Rezept | `/rezepte/[id]` | Bildfläche oben (Platzhalter hellgrün), Kategorie, Name, Chips (Dauer, Schwierigkeit, kcal), Makros, Zutaten, Zubereitung; unten «Tauschen» + «Gekocht» |
| 04-rezept-tauschen.png | Rezept tauschen | BottomSheet auf `/rezepte/[id]` | 3 Alternativen mit ähnlichen Kalorien und Begründung «Passt, weil …»; «Abbrechen» + «Übernehmen» |
| 05-einkaufsliste.png | Einkaufsliste | `/einkauf` | Artikel aus dem Plan, nach Kategorien gruppiert, abhakbar (erledigt = durchgestrichen), «X von Y erledigt» |
| 06-fortschritt.png | Fortschritt | `/fortschritt` | 3 Kennzahl-Karten (Aktuell, Ziel, Seit Start), Zeitraum-Auswahl (4 Wochen / 3 Monate / Alles), Liniendiagramm mit gestrichelter Ziellinie, «+ Gewicht eintragen», letzte Einträge |
| 07-zuhause.png | Was habe ich zuhause? | `/zuhause` | Zutaten-Chips zum Antippen, darunter «Passende Rezepte» mit «X von Y Zutaten» |
| 08-meine-rezepte.png | Meine Rezepte | `/rezepte` | Filter-Chips (Alle, Eigene, Favoriten), «+ Eigenes Rezept», Liste der Rezepte |
| 09-rezept-erfassen.png | Neues Rezept | `/rezepte/neu` | «Zurück», Felder Name, Dauer, Schwierigkeit, Zutaten (im Code zusätzlich: Mahlzeit, kcal, Zubereitung), «Speichern» + «Abbrechen». Keine Navigation unten |

## Feedback (im Mockup nicht gezeigt, in der App umsetzen)
- Erfolgsmeldung nach dem Speichern (z. B. kurze Meldung «Rezept gespeichert ✓»).
- Fehlermeldungen direkt unter dem betroffenen Feld, in `--color-error`, mit verständlichem Text (z. B. «Bitte ein Gewicht zwischen 30 und 250 kg eingeben.»).
- Leere Zustände mit Hinweis (z. B. «Noch keine eigenen Rezepte – erfasse dein erstes.»).
