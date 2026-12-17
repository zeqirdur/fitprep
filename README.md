# Projektdokumentation - FitPrep

## Projektübersicht & Zugänge

| Angabe | Inhalt |
|---|---|
| Projekttitel | FitPrep – Essensplanung passend zum Training |
| Verfasser/in | Duran Zeqiri, _[Klasse ergänzen]_ |
| GitHub-Repository | https://github.com/zeqirdur/fitprep |
| Aktuelle App | https://fitprep-zeqirdur.netlify.app |
| Getestete Version | Usability-Test vom 16.12.2026: Commit [`b521ad2`](https://github.com/zeqirdur/fitprep/commit/b521ad2), eingefroren als Branch [`evaluation-v0.1`](https://github.com/zeqirdur/fitprep/tree/evaluation-v0.1) |
| Testzugänge | Nicht erforderlich. Es gibt kein Login: Jeder Browser erhält beim ersten Besuch automatisch eine anonyme Nutzer-ID (Cookie) und startet beim Willkommen-Screen. Für einen frischen Start ein privates Browserfenster verwenden oder im Profil «Alle Daten löschen». |
| Figma / Referenz-Mockup | Klickbarer Prototyp: [Figma (Play-Modus)](https://www.figma.com/proto/KeHpvvfPFkk0fkh0BtTLWQ/FitPrep-Mockup?node-id=4-99&p=f&t=ukvAZKjcn1u1ZIbC-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=4%3A99) · Alle Screens und Styleguide: [Figma-Datei](https://www.figma.com/design/KeHpvvfPFkk0fkh0BtTLWQ/FitPrep-Mockup?node-id=0-1&t=YHCux8apfQc41hqN-1) |
| Weitere Artefakte | [Problemraum-Analyse](docs/artefakte/01_Ideenfindung_Problemraum-Analyse.pdf) · [Personas, Crazy 8s, Skizze, User Journey Map](docs/artefakte/02_Skizzieren_Personas_Crazy8s_Journey.pdf) · [UI-Prototyping (Designentscheide, Workflows)](docs/artefakte/03_UI-Prototyping_Mockup.pdf) · [Usability-Evaluation](docs/evaluation/) |

## Inhaltsverzeichnis

[Projektübersicht & Zugänge](#projektübersicht--zugänge)

1. [Ausgangslage](#1-ausgangslage)
2. [Lösungsidee](#2-lösungsidee)
3. [Vorgehen & Artefakte](#3-vorgehen--artefakte)
    1. [Understand & Define](#31-understand--define)
    2. [Sketch](#32-sketch)
    3. [Decide](#33-decide)
    4. [Prototype](#34-prototype)
    5. [Validate](#35-validate)
4. [Erweiterungen [Optional]](#4-erweiterungen-optional)
5. [Projektorganisation [Optional]](#5-projektorganisation-optional)
6. [KI-Deklaration](#6-ki-deklaration)
7. [Anhang [Optional]](#7-anhang-optional)

## 1. Ausgangslage

- **Problem:** Wer regelmässig trainiert, möchte sich gezielt ernähren, weiss aber oft nicht, *was* und *wie viel* er oder sie essen soll. Pläne aus dem Internet passen selten zu Ziel, Sportart, Geschmack und Alltag, und im Alltag fehlt die Zeit für Planung, Einkauf und Kochen. Planung, Rezepte, Einkauf und Fortschritt sind heute meist auf mehrere Apps und Notizen verteilt.
  *Beispiel:* Ein Student, der viermal pro Woche ins Gym geht, will Muskeln aufbauen. Er isst oft Mensa oder Take-away, findet Rezepte im Internet zu kompliziert und gibt nach ein paar Wochen auf, weil er keinen Fortschritt sieht (Proto-Persona «Luca», siehe [3.1](#31-understand--define)).
  Die Relevanz zeigt die Recherche: 52 % der Schweizer Bevölkerung ab 15 Jahren sind sehr sportaktiv (BASPO, «Sport Schweiz 2026»), gleichzeitig ernähren sich laut der nationalen Ernährungserhebung menuCH weniger als 1 % gemäss den Empfehlungen ([Quellen](docs/artefakte/01_Ideenfindung_Problemraum-Analyse.pdf)).
- **Ziele:**
  - Ein persönlicher Wochenplan, der zu Ziel, Körperdaten, Sportart und Trainingstagen passt.
  - Rezepte, die zu Geschmack, Unverträglichkeiten und Kocherfahrung passen (mit Dauer und Schwierigkeit).
  - Flexibler Kochstil: vorkochen (Meal Prep), täglich frisch oder mit dem, was zuhause ist.
  - Planung, Rezepte, Einkauf und Fortschritt an einem Ort, wenig Aufwand im Alltag.
- **Primäre Zielgruppe:** Sportlich aktive junge Erwachsene (ca. 18–35 Jahre), Studierende und Berufstätige mit einem Körperziel (Muskelaufbau, Abnehmen, Gewicht halten), inklusive Vereins- und Kampfsportler:innen mit unregelmässigen Trainingszeiten.
- **Weitere Stakeholder [Optional]:** Nicht im Fokus. Eltern oder ältere Menschen mit wenig Zeit haben ähnliche Bedürfnisse, werden in diesem Projekt aber nicht primär betrachtet.

## 2. Lösungsidee

FitPrep ist eine mobile Web-App: Ein kurzer Fragebogen erzeugt einen persönlichen Wochenplan, der Plan führt zu Rezepten, gegessene Mahlzeiten werden abgehakt.

- **Kernfunktionalität:**
  1. **Plan erstellen:** Willkommen → Fragebogen mit 6 Fragen (Ziel, Körperdaten, Sport und Trainingstage, Kocherfahrung, Ernährung und Unverträglichkeiten, Kochstil) → «Dein Plan ist bereit» mit dem berechneten Kalorienziel → Mein Plan.
  2. **Plan umsetzen:** Mein Plan (Wochentag wählen, 4 Mahlzeiten, Kalorienfortschritt) → Rezept öffnen → «Gekocht» bzw. Mahlzeit abhaken.
  3. **Eigene Rezepte erfassen:** Rezepte-Übersicht → «+ Eigenes Rezept» → Formular mit Validierung → gespeichertes Rezept.
  4. **Angaben ändern:** Profil → Angaben ändern oder neuen Wochenplan erstellen.

  Die Abläufe sind als Flowchart in [3.4.1](#341-entwurf-design) dargestellt.
- **Annahmen [Optional]:**
  - Sporttreibende möchten sich gezielt ernähren, scheitern aber am Aufwand für Planung und Einkauf.
  - Ein Plan wird eher eingehalten, wenn er Vorlieben und Kocherfahrung berücksichtigt.
  - Nicht alle wollen Meal Prep: Ein wählbarer Kochstil passt besser zum Alltag.
  - Ein sichtbarer Fortschritt erhöht die Motivation.
- **Abgrenzung [Optional]:**
  - Keine KI in der App: Der Plan wird **regelbasiert** berechnet (nachvollziehbar und testbar).
  - Keine medizinische oder ernährungswissenschaftliche Beratung; die Kalorienwerte sind Richtwerte.
  - Kein Login und keine Benutzerkonten (anonyme Nutzer-ID pro Browser).
  - Keine Anbindung an Händler oder Preise; kein Lebensmittel-Tracking mit Datenbank-Suche (wie MyFitnessPal).

## 3. Vorgehen & Artefakte

Das Projekt folgte den Phasen aus dem Unterricht: Understand & Define (Problemraum), Sketch (Personas, Crazy 8s, Skizze), Decide (Variante, User Journey, Mockup), Prototype (Figma-Mockup, dann SvelteKit-App) und Validate (Usability-Test). Die Originalabgaben der einzelnen Phasen liegen unter [`docs/artefakte/`](docs/artefakte/).

### 3.1 Understand & Define
- **Zielgruppenverständnis:**
  - **Problemraum-Analyse** ([PDF](docs/artefakte/01_Ideenfindung_Problemraum-Analyse.pdf)): drei Problemräume (Ernährung passend zum Sport, Kochen im Alltag, Fortschritt und Motivation), Nutzer:innen mit Bedürfnissen und Herausforderungen, How-Might-We-Fragen.
  - **How-Might-We-Fragen** (aus der Problemraum-Analyse):
    - Wie könnten wir sportlich aktiven jungen Erwachsenen helfen, einen Ernährungsplan zu erhalten, der zu ihrem Ziel, ihrer Sportart und ihrem Geschmack passt?
    - Wie könnten wir gesunde Ernährung planbar machen, egal ob jemand lieber vorkocht oder täglich frisch kocht?
    - Wie könnten wir Nutzer:innen helfen, aus den Zutaten, die sie zuhause haben, ein passendes Gericht zu finden?
    - Wie könnten wir Fortschritte bei Gewicht und Training so sichtbar machen, dass die Motivation erhalten bleibt?
  - **Recherche:** Statistiken (BASPO «Sport Schweiz 2026», menuCH) und Analyse bestehender Lösungen: Eat This Much, FOOBY, SuperCook, MyFitnessPal und Fddb mit Stärken und Schwächen.
  - **Proto-Personas** ([PDF, Kapitel 1](docs/artefakte/02_Skizzieren_Personas_Crazy8s_Journey.pdf)):
    - **Luca** (23, Student, Muskelaufbau, wenig Kocherfahrung)
    - **Sara** (29, Pflegefachfrau im Schichtdienst, Abnehmen, Laktoseintoleranz, kocht gern vor)
    - **Marco** (31, Kickboxer, Gewicht halten, kocht spontan mit dem, was da ist)
- **Wesentliche Erkenntnisse:**
  - Viele sind sportlich aktiv, setzen eine gezielte Ernährung aber nicht um. Der Aufwand und fehlendes Wissen sind die Hürde, nicht die Motivation.
  - Bestehende Apps sind entweder **Tracking**-Apps (Kalorien zählen, aber kein «Was koche ich?») oder **Rezept**-Apps (Inspiration ohne persönliche Ziele). Eine Planung nach Ziel, Sportart *und* Kochstil fehlt.
  - Die Personas unterscheiden sich stark im Kochstil (vorkochen, frisch, spontan) und in der Kocherfahrung. Deshalb werden beides **Eingaben im Fragebogen**.
  - Trainingstage brauchen mehr Energie. Deshalb rechnet der Plan **Trainings- und Ruhetage getrennt**.
  - Offene Fragen für die Nutzerforschung (z. B. «Überfordern Kalorien und Makros Einsteiger:innen?») wurden festgehalten und teilweise im Usability-Test geprüft ([3.5](#35-validate)).

### 3.2 Sketch
- **Variantenüberblick:** In den Crazy 8s wurde der **Haupt-Flow in 8 Schritten** skizziert (laut Übung Woche 9 sind «8 Varianten desselben Features oder 8 Schritte innerhalb des Flows» möglich) (Ziel wählen → Sport und Kochstil → Vorlieben und Erfahrung → Plan erstellen → Rezept ansehen → Rezept tauschen → Einkaufsliste → Fortschritt). Die Varianten entstanden auf Ebene der einzelnen Screens und über die Iterationen bis zum Mockup:

  | Element | Crazy 8s | Ausgearbeitete Skizze | Figma-Mockup |
  |---|---|---|---|
  | Fragebogen | 3 Screens mit mehreren Fragen | eine Frage pro Screen mit Fortschrittsbalken | wie Skizze, Auswahlkarten |
  | Plan | Tagesansicht mit Liste | Wochenleiste Mo–So, Trainingstag-Hinweis, Kalorienbalken, Mahlzeiten abhaken | wie Skizze |
  | Rezept tauschen | eigener Screen | Bottom Sheet über dem Rezept, mit Abbrechen | wie Skizze, mit Begründung «Passt, weil …» |
  | Einkaufsliste | einfache Liste | nach Kategorien gruppiert | wie Skizze |
  | Fortschritt | Graph und Gewicht | mit Zielgewicht und Zeitraum-Auswahl | wie Skizze |
  | Navigation | – | 4 Tabs | 5 Tabs («Rezepte» als eigener Tab) |

- **Skizzen:**

  **Crazy 8s:** 8 Schritte des Haupt-Flows ([gross ansehen](docs/artefakte/crazy8s.jpg))
  <br><img src="docs/artefakte/crazy8s.jpg" alt="Crazy 8s: 8 Skizzen vom Ziel wählen bis Fortschritt" width="640">

  **Ausgearbeitete Skizze (Happy Path):** 6 Screens mit dem eingearbeiteten Peer-Feedback ([gross ansehen](docs/artefakte/skizze.jpg))
  <br><img src="docs/artefakte/skizze.jpg" alt="Ausgearbeitete Skizze: Fragebogen, Mein Plan, Rezept, Rezept tauschen, Einkaufsliste, Fortschritt" width="640">

### 3.3 Decide
- **Gewählte Variante & Begründung:** Weiterverfolgt wurde der Haupt-Flow als Ganzes, in der ausgearbeiteten Skizze auf 6 Screens verdichtet. Die Entscheidkriterien waren:
  - **Abdeckung des Kerns:** Der Flow enthält persönlichen Plan, Anpassung, Einkauf und Fortschritt und damit die wichtigsten Punkte aus der Problemraum-Analyse.
  - **Passung zu den Personas:** Ein einfacher, klarer Ablauf passt z. B. für Einsteiger Luca.
  - **Peer-Feedback (Punktevergabe):** «Rezept tauschen» erhielt 4 Punkte, «Plan erstellen» 3, Einkaufsliste und Fortschritt je 1. Plan und Anpassung sind also das Herzstück.

  Alle Vorschläge aus dem Peer-Feedback wurden übernommen:
  - Wochentage Mo–So mit markierten Trainingstagen
  - Kalorienbalken und Mahlzeiten zum Abhaken
  - nur Alternativen mit ähnlichen Kalorien, mit Begründung und Abbrechen-Button
  - Einkaufsliste nach Kategorien
  - Zielgewicht und wählbarer Zeitraum

  Details: [PDF, Kapitel 3–4](docs/artefakte/02_Skizzieren_Personas_Crazy8s_Journey.pdf).
- **End-to-End-Ablauf:** Die User Journey Map (SOLL-Zustand) beschreibt das Szenario «Luca erstellt seinen ersten Wochenplan und setzt ihn um» in 5 Phasen mit Ziel, Aktionen, Touchpoints, Emotion, Risiken und Gegenmassnahmen:
  1. Einstieg und Fragebogen
  2. Plan erhalten
  3. Plan anpassen
  4. Einkaufen
  5. Kochen und Fortschritt

  <img src="docs/artefakte/user-journey-map.png" alt="User Journey Map von Luca in 5 Phasen" width="760">

  Gegenmassnahmen aus der Journey wurden umgesetzt, z. B.:
  - Fortschrittsbalken und eine Frage pro Screen gegen Abbruch im Fragebogen
  - Angaben später änderbar über das Profil
  - Zahlen als einfache Balken
- **Mockup:** Link siehe «Figma / Referenz-Mockup» in der [Projektübersicht](#projektübersicht--zugänge). Das Mockup wurde selbst in Figma gebaut, mit Farb- und Textstilen, Komponenten mit Varianten und 9 verlinkten Screens. Designentscheide und Einordnung nach Richter & Flückiger: [PDF](docs/artefakte/03_UI-Prototyping_Mockup.pdf).

  | Fragebogen | Mein Plan | Rezept | Rezept tauschen | Einkaufsliste |
  |---|---|---|---|---|
  | <img src="docs/mockup/01-fragebogen.png" width="140"> | <img src="docs/mockup/02-mein-plan.png" width="140"> | <img src="docs/mockup/03-rezept.png" width="140"> | <img src="docs/mockup/04-rezept-tauschen.png" width="140"> | <img src="docs/mockup/05-einkaufsliste.png" width="140"> |
  | Eine Frage pro Screen, Fortschritt «Frage 4 von 6» | Wochenleiste, Trainingstag-Hinweis, Kalorienbalken, Mahlzeiten abhaken | Dauer, Schwierigkeit, Nährwerte, Zutaten, Zubereitung | Bottom Sheet mit 3 Alternativen und Begründung | Nach Kategorien, abhakbar |

  | Fortschritt | Zuhause | Meine Rezepte | Rezept erfassen |
  |---|---|---|---|
  | <img src="docs/mockup/06-fortschritt.png" width="140"> | <img src="docs/mockup/07-zuhause.png" width="140"> | <img src="docs/mockup/08-meine-rezepte.png" width="140"> | <img src="docs/mockup/09-rezept-erfassen.png" width="140"> |
  | Gewichtsverlauf mit Ziellinie, Zeitraum wählbar | Zutaten antippen, passende Rezepte | Filter, eigene Rezepte | Formular mit denselben Feldern wie die Rezeptansicht |

### 3.4 Prototype

#### 3.4.1. Entwurf (Design)
- **Informationsarchitektur:**
  - **Einstieg (einmalig):** Willkommen → Fragebogen (6 Schritte) → «Dein Plan ist bereit».
  - **Hauptbereiche** über eine **Navigation unten** mit 5 Tabs:
    - **Plan** (Startseite für wiederkehrende Nutzer:innen)
    - **Rezepte**
    - **Einkauf**
    - **Zuhause**
    - **Fortschritt**
  - **Unterseiten:** Rezeptdetail (aus Plan oder Rezepteliste), «Neues Rezept» (aus Rezepte), Profil (über das Profil-Symbol in «Mein Plan»).

  Hauptablauf und Navigation als Flowchart:

  <img src="docs/artefakte/flow-hauptablauf.png" alt="Flowchart Hauptablauf: Fragebogen, Plan, Rezept, Tauschen" width="760">

  <img src="docs/artefakte/flow-navigation.png" alt="Flowchart Navigation mit fünf Tabs und Nebenabläufen" width="760">
- **User Interface Design:** Wichtige Screens der umgesetzten App (Stand des Usability-Tests, Version `evaluation-v0.1`; spätere Erweiterungen siehe [Kapitel 4](#4-erweiterungen-optional)):

  | Willkommen | Fragebogen | Validierung | Plan ist bereit | Mein Plan |
  |---|---|---|---|---|
  | <img src="docs/screenshots/01-willkommen.png" width="140"> | <img src="docs/screenshots/02-fragebogen-ziel.png" width="140"> | <img src="docs/screenshots/03-fragebogen-validierung.png" width="140"> | <img src="docs/screenshots/04-plan-bereit.png" width="140"> | <img src="docs/screenshots/05-mein-plan.png" width="140"> |
  | Erklärt die App in 3 Punkten, Start ohne Anmeldung | Grosse Auswahlkarten, Fortschrittsbalken | Fehlermeldung direkt am Feld | Zeigt das berechnete Kalorienziel und wie es entsteht | Wochenleiste, Trainingstag-Markierung, Kalorienbalken, abhakbare Mahlzeiten |

  | Rezept | Meine Rezepte | Rezept erfassen | Einkaufsliste | Profil |
  |---|---|---|---|---|
  | <img src="docs/screenshots/06-rezept.png" width="140"> | <img src="docs/screenshots/07-rezepte.png" width="140"> | <img src="docs/screenshots/08-rezept-erfassen-fehler.png" width="140"> | <img src="docs/screenshots/09-einkaufsliste.png" width="140"> | <img src="docs/screenshots/10-profil.png" width="140"> |
  | Dauer, Schwierigkeit, Nährwerte; «Gekocht» aus dem Plan | Filter Alle/Eigene, «+ Eigenes Rezept» | Validierung inkl. Plausibilitätsprüfung der Nährwerte | Zutaten der Woche zusammengezählt, nach Kategorien | Angaben ansehen, ändern, neuen Plan erstellen, Daten löschen |
- **Designentscheidungen:**
  - **Mobile first:** Die App wird in der Küche, im Laden und nach dem Training benutzt. Am Computer erscheint sie zentriert in Handybreite (max. 480 px).
  - **Navigation unten mit 5 Tabs** (Muster aus iOS/Android, gut mit dem Daumen erreichbar). Der aktive Tab ist grün, was den Systemstatus sichtbar macht (Nielsen).
  - **Eine Frage pro Screen** mit Fortschrittsbalken und grossen Auswahlkarten statt Dropdowns. «Zurück» und «Weiter» stehen immer an derselben Stelle.
  - **Farben mit fester Bedeutung:** Grün = Hauptaktion und Auswahl, Orange = Training, Rot = Fehler. Alle Farben und Schriften sind als Design-Tokens zentral definiert ([`DESIGN.md`](docs/mockup/DESIGN.md), [`src/app.css`](src/app.css)), konsistent mit dem Figma-Styleguide.
  - **Wiederverwendbare Komponenten** wie im Mockup (Auswahlkarte, Chip, Mahlzeit-Karte, Listen-Karte, Navigation). Gleiche Elemente sehen überall gleich aus (Nielsen: Konsistenz).
  - **Touch-Ziele mindestens 44 px** (Apple HIG).
  - **Gegenüber dem Mockup ergänzt:**
    - Willkommen-Screen (erster Eindruck, Erklärung)
    - «Dein Plan ist bereit» (macht die Berechnung nachvollziehbar)
    - Profil (Angaben ändern, Daten löschen)
    - Erfolgs- und Fehlermeldungen, leere Zustände und eine Fehlerseite

#### 3.4.2. Umsetzung (Technik)
- **Technologie-Stack:** SvelteKit 3 (Svelte 5 mit Runes, TypeScript). Bibliotheken:
  - offizieller **MongoDB**-Node-Treiber (Datenbank MongoDB Atlas)
  - **@sveltejs/adapter-netlify** (Deployment)
  - **Vitest** (Unit-Tests)
  - Schrift **Inter** (Google Fonts), Icon-Pfade aus **Tabler Icons** (siehe [Anhang](#7-anhang-optional))
- **Tooling:**
  - Figma (Mockup)
  - GitHub (Repository)
  - MongoDB Atlas (Datenbank, Free Tier)
  - Netlify (Hosting, automatisches Deployment bei jedem Push)
  - npm-Skripte `dev`, `check`, `test`, `build`

  Entwickelt wurde mit einem KI-Agenten in einer Cloud-Arbeitsumgebung, siehe Kapitel [KI-Deklaration](#6-ki-deklaration).
- **Vorgehen bei der Implementierung:** Die Umsetzung erfolgte in kleinen, einzeln geprüften Schritten mit je einem Commit:
  1. Projekt aufsetzen
  2. Design-Vorgaben aus dem Mockup als `AGENTS.md` und `DESIGN.md` festhalten
  3. Datenmodell und Datenbank
  4. Planlogik mit Tests
  5. Komponenten
  6. Seiten des Hauptworkflows
  7. Rezepte und Profil

  Nach jedem Schritt liefen Typprüfung (`npm run check`) und Unit-Tests (`npm run test`), danach wurde im Browser durchgeklickt. Die Fachlogik (Fragebogen-Inhalte, Berechnungsregeln, Kochstile, Abgrenzung) und die Design-Vorgaben stammen aus den eigenen Vorarbeiten. Die Programmierung übernahm ein KI-Agent unter eigener Steuerung und Prüfung, Details in [Kapitel 6](#6-ki-deklaration). Fehler aus dem Betrieb wurden gezielt behoben, z. B. eine fehlerhafte Datenbank-Anmeldung auf Netlify: Analyse über die Netlify-Logs, Neu-Verbindung nach einem Fehler in [`db.ts`](src/lib/server/db.ts).
- **Struktur & Komponenten:**
  - **Routen** ([`src/routes/`](src/routes/)):
    - `/willkommen`, `/fragebogen`, `/plan/bereit`, `/plan`
    - `/rezepte`, `/rezepte/[id]`, `/rezepte/neu`
    - `/einkauf`, `/zuhause`, `/fortschritt`, `/profil`
    - Fehlerseite `+error.svelte`
  - `/` leitet je nach Profil auf «Willkommen» oder «Mein Plan» weiter.
  - **Formulare** laufen über SvelteKit **Form Actions** mit `use:enhance`: Die Daten werden serverseitig validiert, Eingaben bleiben bei Fehlern erhalten.
  - **Komponenten** ([`src/lib/components/`](src/lib/components/)): `BottomNav`, `PageHeader`, `ChoiceCard`, `Chip`, `MealCard`, `ListCard`, `ProgressBar`, `Alert`, `Icon`, `ComingSoon`.
  - **State:** Seitenzustand mit Svelte-5-Runes (`$state`, `$derived`). Persistente Daten liegen ausschliesslich in der Datenbank.
  - **Reine Logik mit Tests** ([`src/lib/`](src/lib/)):
    - [`plan.ts`](src/lib/plan.ts): Kalorienbedarf und Wochenplan
    - [`validation.ts`](src/lib/validation.ts): Validierung von Fragebogen und Rezept
    - [`ingredients.ts`](src/lib/ingredients.ts): Zutaten-Parser und Einkaufsliste
    - Unit-Tests jeweils in `*.test.ts`
- **Daten & Schnittstellen:**
  - **MongoDB Atlas**, Datenbank `fitprep`, mit zwei Collections:
    - `recipes`: 29 eigene Beispielrezepte (werden bei leerer Datenbank automatisch geladen) plus eigene Rezepte mit `ownerId`
    - `profiles`: Antworten aus dem Fragebogen, berechnete Kalorienziele, Wochenplan mit Erledigt-Status
  - Zugriff nur serverseitig über [`src/lib/server/db.ts`](src/lib/server/db.ts).
  - Im Atlas Data Explorer geprüft (erneut am 17.12.2026 mit Screenshot): Die Datenbank `fitprep` enthält die Collections `profiles` und `recipes` ([Nachweis](docs/evaluation/nachweise/atlas-datenbank-fitprep.png)).
  - Die Verbindung (`MONGODB_URI`) ist als Umgebungsvariable in Netlify bzw. lokal in `.env` hinterlegt und **nicht im Repository** ([`src/env.ts`](src/env.ts), [`.env.example`](.env.example)).
  - Ohne `MONGODB_URI` nutzt der Entwicklungsserver einen temporären Speicher im Arbeitsspeicher.
  - Die Nutzer-Zuordnung erfolgt über eine anonyme ID im Cookie `uid` ([`src/hooks.server.ts`](src/hooks.server.ts)).
- **Deployment:** Link siehe «Aktuelle App» in der [Projektübersicht](#projektübersicht--zugänge). Netlify baut bei jedem Push auf `main` automatisch neu (Konfiguration: [`netlify.toml`](netlify.toml)).
- **Besondere Entscheidungen:**
  - **Kein Login, sondern eine anonyme ID pro Browser:** Testpersonen überschreiben sich so nicht gegenseitig, und der Einstieg geht ohne Registrierung. Ein Login wäre eine mögliche Erweiterung.
  - **Regelbasierter Plan statt KI** ([`plan.ts`](src/lib/plan.ts)): Das Ergebnis ist nachvollziehbar und testbar.
    - Grundumsatz nach Mifflin-St Jeor × Aktivitätsfaktor 1,45
    - Anpassung ans Ziel: −400 kcal (Abnehmen) bzw. +300 kcal (Muskelaufbau)
    - +300 kcal an Trainingstagen
    - Aufteilung auf die Mahlzeiten: 25 / 35 / 10 / 30 %
    - Unverträglichkeiten und «vegetarisch» werden nie gelockert; die Schwierigkeit nur, wenn sonst kein Rezept passt
    - Bei Meal Prep wiederholen sich Mittag- und Abendessen in Blöcken (Mo–Mi, Do–Fr, Sa–So)
  - **Plausibilitätsprüfung im Rezeptformular:** Nährwerte, die nicht zu den Kalorien passen (Abweichung über 35 %), werden mit einer verständlichen Meldung abgelehnt.
  - **Vereinfachungen:**
    - Beispielrezepte statt einer grossen Lebensmitteldatenbank. Die Nährwerte (kcal, Protein, Kohlenhydrate, Fett) der Beispielrezepte sind **geschätzte Richtwerte**, nicht aus einer Nährwert-Datenbank berechnet
    - Bild-Platzhalter statt Fotos (aus Urheberrechtsgründen)
    - «Zuhause» und «Fortschritt» sind im Zwischenstand Platzhalter, siehe [Kapitel 4](#4-erweiterungen-optional)


### 3.5 Validate
- **Getestete Version:** Link und Commit siehe «Getestete Version» in der [Projektübersicht](#projektübersicht--zugänge). Getestet wurde der Stand von Commit `b521ad2` auf https://fitprep-zeqirdur.netlify.app; der Code dieses Stands ist im Branch `evaluation-v0.1` eingefroren.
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

## 4. Erweiterungen [Optional]
Dokumentiert hier Erweiterungen über den Mindestumfang hinaus. Ordnet jede Erweiterung einem der beiden Unterkapitel zu und beschreibt sie einzeln.

> **Stand 17.12.2026:** Weitere Erweiterungen sind in Arbeit und werden hier ergänzt: freie Einträge für Kalorien und Protein (R1), spontanes Training erfassen (R2), Fortschritt mit Gewichtsdiagramm, «Was habe ich zuhause?», zweite Testrunde.

### 4.1 Software-Erweiterungen
Hierzu gehören zusätzliche Funktionen und technische Verbesserungen am Prototyp.

#### 4.1.1 Einkaufsliste zum Abhaken, erreichbar aus «Mein Plan»
- **Beschreibung & Nutzen:** Die Einkaufsliste ist jetzt im Laden benutzbar: Jeder Artikel lässt sich mit einem Tipp abhaken (durchgestrichen) und wieder zurücknehmen. Oben zeigt ein Fortschrittsbalken «x von y Artikeln». Mit «Alle Häkchen entfernen» beginnt man den nächsten Einkauf. Der Stand wird gespeichert und bleibt auch nach dem Neuladen oder auf einem anderen Tab erhalten. In «Mein Plan» führt eine Karte «Einkaufsliste für die Woche · x von y Artikeln offen» direkt zur Liste. Den Hinweis «Zwischenstand» gibt es nicht mehr.
- **Abgrenzung zum Mindestumfang:** Der Mindestumfang (Übung 11) verlangt eine Übersichtsseite mit Daten aus der Datenbank und eine Seite zum Erfassen oder Bearbeiten. Beides deckt «Mein Plan» bzw. «Rezept erfassen» ab. Die Einkaufsliste war bis zum Test nur eine Anzeige. Neu sind das Abhaken mit gespeichertem Zustand, der Fortschritt, das Zurücksetzen und der Zugang aus «Mein Plan».
- **Umsetzung:**
  - Im Profil wird neu die Liste der abgehakten Artikel gespeichert (`shoppingChecked`, Collection `profiles`). Ein Artikel wird über einen Schlüssel aus Name und Einheit erkannt.
  - Bei einem neuen Wochenplan wird die Liste automatisch zurückgesetzt, weil sich die Zutaten ändern.
  - Zwei Form Actions: `toggle` (abhaken bzw. zurücknehmen, nur für Artikel der aktuellen Liste) und `zuruecksetzen`. Mit `use:enhance` wechselt das Häkchen sofort im Browser. Die Seite wird nicht nach jedem Klick neu geladen, nur bei einem Fehler.
  - Die Datenbank wird atomar geändert (MongoDB `$addToSet` / `$pull`, Funktion `setShoppingChecked`). So gehen auch bei schnellem Abhaken mehrerer Artikel keine Klicks verloren. Anlass war eine Verzögerung, die mir beim eigenen Test online auffiel.
  - Die Liste wird an einer Stelle berechnet und von der Einkaufsliste und von «Mein Plan» gemeinsam verwendet.
- **Nachweise:**

  | Vorher (getestete Version) | Nachher: Abhaken | Nachher: Link in «Mein Plan» |
  |---|---|---|
  | <img src="docs/screenshots/09-einkaufsliste.png" width="160"> | <img src="docs/screenshots/11-einkaufsliste-abhaken.png" width="160"> | <img src="docs/screenshots/12-plan-einkaufslink.png" width="160"> |
  | Nur Anzeige, Hinweis «Zwischenstand» | 3 von 46 Artikeln abgehakt, Fortschrittsbalken | Karte unter den Mahlzeiten mit Anzahl offener Artikel |

  Codestellen:
  - [`src/routes/einkauf/+page.server.ts`](src/routes/einkauf/+page.server.ts): `load` sowie Actions `toggle` und `zuruecksetzen`
  - [`src/routes/einkauf/+page.svelte`](src/routes/einkauf/+page.svelte): Liste mit Abhaken, Fortschritt, Zurücksetzen
  - [`src/lib/server/db.ts`](src/lib/server/db.ts): `setShoppingChecked`
  - [`src/lib/server/profile.ts`](src/lib/server/profile.ts): `shoppingListFor` (gemeinsame Berechnung) und Zurücksetzen in `saveProfileWithPlan`
  - [`src/lib/ingredients.ts`](src/lib/ingredients.ts): `shoppingKey`, Tests in [`ingredients.test.ts`](src/lib/ingredients.test.ts)
  - [`src/routes/plan/+page.svelte`](src/routes/plan/+page.svelte) und [`+page.server.ts`](src/routes/plan/+page.server.ts): Karte «Einkaufsliste für die Woche»
  - Commit `efdaa0e` (`feat: Einkaufsliste abhaken und Link von Mein Plan (Issue I2)`)
- **Bezug zur Evaluation:** Ja. Issue **I2** (Schweregrad 3, Entscheid «Ändern (hoch)», [Auswertung](docs/evaluation/auswertung.md)): Beide Testpersonen fanden die Einkaufsliste nicht bzw. hielten sie für «noch in Arbeit» (Aufgabe A5). Umgesetzt wurden alle drei vorgeschlagenen Massnahmen: abhaken, Hinweis entfernen, Link aus «Mein Plan».

#### 4.1.2 Eigene Rezepte bearbeiten
- **Beschreibung & Nutzen:** Eigene Rezepte lassen sich nachträglich ändern, z. B. eine Zutat ergänzen oder die Nährwerte korrigieren. Bisher ging das nur durch Löschen und neu Erfassen. Dabei ging auch der Platz im Wochenplan verloren. Auf der Rezeptseite eines eigenen Rezepts gibt es neu den Button «Rezept bearbeiten». Das Formular ist mit den gespeicherten Werten ausgefüllt. Nach dem Speichern erscheint «Änderungen gespeichert ✓».
- **Abgrenzung zum Mindestumfang:** Übung 11 verlangt eine Seite, auf der Daten «erfasst oder bearbeitet» werden. Das Erfassen («Neues Rezept») war schon umgesetzt. Das Bearbeiten ist zusätzlich. Damit sind für eigene Rezepte jetzt Erfassen, Anzeigen, Bearbeiten und Löschen möglich.
- **Umsetzung:**
  - Neue Seite `/rezepte/[id]/bearbeiten` mit `load` und Form Action. Nur eigene Rezepte sind bearbeitbar, Beispielrezepte und fremde Rezepte ergeben «nicht gefunden» (serverseitig geprüft, auch in der Datenbankabfrage über `ownerId`).
  - Die ID bleibt gleich, deshalb bleibt das Rezept im Wochenplan erhalten.
  - Das Formular ist jetzt eine gemeinsame Komponente `RecipeForm` für «Neues Rezept» und «Rezept bearbeiten». Validierung und Fehlermeldungen sind gleich wie beim Erfassen.
  - Die Zutaten werden für das Formular wieder in Textzeilen umgewandelt («150 g Pouletbrust»). Ein Test prüft mit allen 29 Beispielrezepten, dass dabei nichts verloren geht.
- **Nachweise:**

  | Formular mit gespeicherten Werten | Nach dem Speichern |
  |---|---|
  | <img src="docs/screenshots/13-rezept-bearbeiten.png" width="160"> | <img src="docs/screenshots/14-rezept-gespeichert.png" width="160"> |
  | Alle Felder vorausgefüllt | Name, kcal und Zutat «80 g Beeren» geändert; Buttons «Rezept bearbeiten» und «Rezept löschen» |

  Codestellen:
  - [`src/routes/rezepte/[id]/bearbeiten/+page.server.ts`](src/routes/rezepte/[id]/bearbeiten/+page.server.ts): `ownRecipe` (Berechtigung), `load`, Action `default`
  - [`src/lib/components/RecipeForm.svelte`](src/lib/components/RecipeForm.svelte): gemeinsames Formular
  - [`src/lib/server/db.ts`](src/lib/server/db.ts): `updateRecipe` (MongoDB `replaceOne` mit `ownerId`)
  - [`src/lib/validation.ts`](src/lib/validation.ts): `recipeToFormValues`, `formValues`; [`src/lib/ingredients.ts`](src/lib/ingredients.ts): `formatIngredientLine`; Tests in [`validation.test.ts`](src/lib/validation.test.ts) und [`ingredients.test.ts`](src/lib/ingredients.test.ts)
  - Commit `d0eca29` (`feat: eigene Rezepte bearbeiten`)
- **Bezug zur Evaluation:** Nein. Eigene Idee: Ein falsch erfasstes Rezept sollte man korrigieren können, ohne es zu löschen. Umgesetzt mit KI-Unterstützung (siehe [Kapitel 6](#6-ki-deklaration)).

### 4.2 Weitere Erweiterungen
_(folgt)_

## 5. Projektorganisation [Optional]

- **Repository & Struktur:** Repository-Link siehe [Projektübersicht](#projektübersicht--zugänge).

  | Ordner/Datei | Inhalt |
  |---|---|
  | `src/routes/` | Seiten |
  | `src/lib/` | Komponenten, Logik mit Tests, Datenzugriff |
  | `docs/artefakte/` | Abgaben aus Ideenfindung, Skizzieren und UI-Prototyping |
  | `docs/mockup/` | Figma-Screens und Design-Vorgaben |
  | `docs/evaluation/` | Testplan, Material, Protokolle, Auswertung |
  | `docs/screenshots/` | Screenshots der App |
  | `AGENTS.md` | Projektregeln für den KI-Agenten |
- **Issue-Management:** _(wird mit den Erweiterungen ergänzt: GitHub Issues für die Verbesserungen aus der Evaluation)_
- **Commit-Praxis:**
  - Kleine, sprechende Commits nach **Conventional Commits** (`feat:`, `fix:`, `docs:`), z. B. `feat: Mein Plan mit Wochenleiste, Abhaken und Rezept «Gekocht»`.
  - Die getestete Version ist im Branch `evaluation-v0.1` eingefroren.
  - Commits mit KI-Beteiligung tragen den Vermerk `Co-Authored-By: Claude`.

## 6. KI-Deklaration
Die folgende Deklaration ist verpflichtend und beschreibt den Einsatz von KI im Projekt.

### 6.1 KI-Tools
- **Eingesetzte Tools:** **Claude** (Anthropic), Modell **Claude Opus 5.5**, in der Claude-App (claude.ai) als Agent mit eigener Cloud-Arbeitsumgebung. Darin konnte der Agent Code schreiben und ausführen, Tests laufen lassen, die App im Browser prüfen und auf das GitHub-Repository pushen (GitHub-Verbindung). Keine KI-Funktionen in Figma (kein Figma Make). In der App selbst wird keine KI eingesetzt. _[ergänzen, falls weitere Tools wie GitHub Copilot genutzt wurden]_
- **Zweck & Umfang:**
  - **Ideenfindung und Skizzieren:** Recherche-Unterstützung und Quellenprüfung, Ausformulierung und Layout der Abgaben. Proto-Personas und User Journey Map wurden gemeinsam mit der KI erarbeitet: Entwurf durch die KI auf Basis meiner Angaben und der Aufgabenstellung, von mir durchgesehen.
  - **Mockup:** KI-Vorlage für Layout, Styleguide und Beispielinhalte, Schritt-für-Schritt-Anleitung für Figma, Texte der Dokumentation, Flowcharts (Mermaid).
  - **Code:** Die App wurde im Wesentlichen von der KI programmiert:
    - Struktur, Seiten und Komponenten
    - Datenbank-Anbindung
    - Planlogik
    - Validierung
    - Unit-Tests
    - 29 Beispielrezepte (eigene, einfache Rezepttexte, keine kopierten Rezepte)
  - **Evaluation:** Testplan, Testaufgaben, Leitfaden und Protokollvorlagen als KI-Entwurf. Die Auswertung und README-Kapitel 3.5 hat die KI aus meinen Protokollen und Notizen entworfen.
  - **Dokumentation:** Diese README hat die KI aus meinen Vorarbeiten entworfen.
- **Eigene Leistung (Abgrenzung):**
  - **Grundlagen:** Problemraum und Themenwahl, Idee und Anforderungen der App, Entscheide zu Umfang und Prioritäten.
  - **Skizzen:** Crazy 8s und ausgearbeitete Skizze von Hand. Das Peer-Feedback habe ich selbst eingeholt.
  - **Mockup:** Alle 9 Screens selbst in Figma gebaut, inkl. Komponenten, Stile und Verlinkung.
  - **Einrichtung:** MongoDB Atlas und Netlify (Datenbank-Benutzer, Netzwerkfreigabe, Umgebungsvariable, Deployment, Fehlersuche in den Logs).
  - **Usability-Test:** selbst durchgeführt und protokolliert.
  - **Prüfung:** Durchklicken und Prüfen aller Ergebnisse, Korrektur von Inhalten (z. B. Testpersonen-Zuordnung, Zeitpunkte, Netlify-Badge selbst überprüft).
  - _[ergänzen/korrigieren: was du selbst geschrieben, geändert oder entschieden hast]_

### 6.2 Vorgehen mit KI
- **Arbeitsablauf & Aufgabenverteilung:**
  - **Ich:** Ich habe Ziel, Inhalte und Prioritäten vorgegeben (z. B. Fragebogen-Inhalte, Kochstile, Screens). Wichtige Entscheide habe ich selbst getroffen, z. B. kein Login, die zusätzlichen Screens Willkommen, «Plan bereit» und Profil, und welche Issues umgesetzt werden.
  - **Die KI:** Sie hat in eigenen Arbeitsschritten Code geschrieben, Tests ausgeführt, die App im Browser geprüft und in kleinen Commits auf GitHub gepusht.
  - **Handlungsspielraum des Agenten:**
    - Arbeit nur im eigenen Arbeitsbereich und im verbundenen Repository.
    - **Kein Zugriff** auf Passwörter, MongoDB-Zugangsdaten oder das Netlify-Konto. Diese Schritte habe ich selbst ausgeführt, nach Anleitung.
  - **Eingegriffen** habe ich z. B.:
    - Verbindungsfehler zur Datenbank: über die Logs analysiert, Passwort neu gesetzt
    - Nachträge zu den Testprotokollen
    - die Netlify-Einblendung selbst geprüft und mit dem Dozenten abgeklärt
    - die Datenbank in MongoDB Atlas selbst kontrolliert (Collections `profiles` und `recipes` vorhanden)
- **Prompt-Vorgehen & Kontext:**
  - Aufgaben habe ich als Ziel mit Kontext formuliert, z. B. «Übung 11: Hauptworkflow, Übersicht, Erfassen, MongoDB, deployen – bis heute 23:59».
  - Als Kontext dienten die eigenen Abgaben (Ideenfindung, Skizzen, Figma-Screens als PNG), die Aufgabenstellungen und Folien.
  - Zwischenergebnisse (Screenshots, Fehlermeldungen, Testprotokolle) habe ich laufend zurückgegeben.
- **Konfiguration & Werkzeuge:**
  - [`AGENTS.md`](AGENTS.md): Projektregeln (Stack, Befehle, Struktur, Konventionen, Arbeitsregeln wie «check und test müssen grün sein», «keine Secrets im Code»)
  - [`CLAUDE.md`](CLAUDE.md): verweist auf `AGENTS.md`
  - [`docs/mockup/DESIGN.md`](docs/mockup/DESIGN.md): Design-Vorgaben aus dem Figma-Styleguide
  - Verbindung von Claude mit GitHub für Lese- und Schreibzugriff auf das Repository
- **Prüfung & Überarbeitung:**
  - **Automatisch:** Typprüfung (`npm run check`) und Unit-Tests (`npm run test`) bei jedem Schritt. Der Agent hat die App zusätzlich im Browser durchgeklickt und Screenshots geprüft.
  - **Selbst:** Ich habe die online laufende App getestet (privates Fenster, Fragebogen bis Plan, Datenbank-Einträge in MongoDB Atlas kontrolliert; am 17.12.2026 nochmals geprüft und mit Screenshot belegt) und die Ergebnisse mit den Vorgaben und Folien abgeglichen.
  - **Urheberrecht:** keine kopierten Rezepte oder fremden Bilder. Icons und Schrift mit Lizenz (siehe Anhang).
  - **Quellen:** Recherche-Quellen in der Ideenfindung wurden überprüft und verlinkt.

### 6.3 Reflexion
_[Von Duran in eigenen Worten zu schreiben. Leitfragen: Wo hat die KI am meisten geholfen und warum? Wo lag sie falsch oder musste korrigiert werden (z. B. Datenbankfehler, Annahmen, Texte)? Was habe ich gelernt, was ich ohne KI nicht gelernt hätte, und was habe ich dadurch vielleicht weniger selbst gelernt? Welche Risiken sehe ich (Abhängigkeit, Fehler übersehen, Urheberrecht, Datenschutz) und wie bin ich damit umgegangen? Was würde ich beim nächsten Projekt anders machen?]_

## 7. Anhang [Optional]

- **Quellen:**
  - **Tabler Icons** (Icon-Pfade in [`Icon.svelte`](src/lib/components/Icon.svelte)): https://tabler.io/icons, MIT-Lizenz
  - **Inter** (Schrift, eingebunden über Google Fonts): https://fonts.google.com/specimen/Inter, SIL Open Font License 1.1
  - **Rezepte:** eigene, einfache Beispielrezepte (Texte mit KI-Unterstützung erstellt, keine Übernahme fremder Rezepte); Nährwerte sind geschätzte Richtwerte; keine Fotos
  - **Recherche-Quellen** (BASPO, menuCH, App-Beschreibungen): siehe [Problemraum-Analyse](docs/artefakte/01_Ideenfindung_Problemraum-Analyse.pdf)
  - **Kalorienformel:** Mifflin, M. D. et al. (1990): A new predictive equation for resting energy expenditure in healthy individuals. *American Journal of Clinical Nutrition* 51(2), 241–247
- **Testskript & Materialien:**
  - [Testplan](docs/evaluation/testplan.md)
  - [Testaufgaben](docs/evaluation/testaufgaben.md)
  - [Leitfaden](docs/evaluation/leitfaden.md)
  - [Druck- und Formularversion](docs/evaluation/FitPrep_Usability-Test_Material.pdf)
- **Rohdaten/Auswertung:**
  - [Protokolle TP1/TP2](docs/evaluation/protokolle/)
  - [Auswertung mit Issue Map](docs/evaluation/auswertung.md)
  - [Nachweis Netlify-Badge](docs/evaluation/nachweise/netlify-badge-gesperrt.png)
- **Lokal starten:**
  - Voraussetzung: Node.js 22.17 oder neuer
  - `npm install`, dann `.env.example` nach `.env` kopieren und `MONGODB_URI` eintragen (optional)
  - `npm run dev`
  - Tests: `npm run test`, Typen: `npm run check`
