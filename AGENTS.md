# AGENTS.md – FitPrep

## Projekt
FitPrep ist ein Prototyp (ZHAW, Modul Prototyping) für sportorientierte Essensplanung:
Fragebogen → persönlicher Wochenplan → Rezept → «Gekocht» abhaken. Eigene Rezepte erfassen.
Keine KI-Funktionen in der App – der Plan entsteht regelbasiert (`src/lib/plan.ts`).

Stack: SvelteKit 3 (Svelte 5, TypeScript), MongoDB (offizieller Node-Treiber), Vitest, Deployment auf Netlify.

## Befehle
- `npm run dev` – Entwicklungsserver (ohne `MONGODB_URI` läuft ein Speicher im Arbeitsspeicher)
- `npm run test` – Unit-Tests (Vitest)
- `npm run check` – Typen prüfen (svelte-check)
- `npm run build` – Produktions-Build (Netlify-Adapter)

## Projektstruktur
- `src/routes/` – Seiten (Willkommen, Fragebogen, Plan, Rezepte, Einkauf, Zuhause, Fortschritt, Profil)
- `src/lib/components/` – wiederverwendbare UI-Komponenten (BottomNav, Chip, ChoiceCard, MealCard …)
- `src/lib/server/db.ts` – Datenzugriff (MongoDB bzw. In-Memory im Dev-Modus)
- `src/lib/plan.ts`, `validation.ts`, `ingredients.ts` – reine Logik, mit Tests (`*.test.ts`)
- `src/lib/data/recipes.ts` – Beispielrezepte, werden bei leerer DB automatisch geladen
- `docs/mockup/` – Figma-Screens (PNG) und `DESIGN.md` mit Farben, Schriften, Komponenten

## Konventionen
- Svelte 5 Runes (`$state`, `$derived`, `$props`), keine Legacy-Syntax.
- Imports aus `src/lib` über `#lib/...` mit Dateiendung (z. B. `#lib/types.ts`).
- Umgebungsvariablen sind in `src/env.ts` definiert und werden aus `$app/env/private` importiert.
- Formulare mit SvelteKit Form Actions (`+page.server.ts`) und `use:enhance`; Validierung serverseitig in `src/lib/validation.ts`.
- Farben/Schriften nur über CSS-Variablen aus `src/app.css` (siehe `docs/mockup/DESIGN.md`).
- Mobile first, max. 480 px breit zentriert.
- UI-Texte auf Deutsch (Schweizer Schreibweise: ss statt ß), Code und Kommentare auf Englisch.
- Nutzer ohne Login: anonyme ID im Cookie `uid` (`src/hooks.server.ts`); alle Daten sind an diese ID gebunden.

## Arbeitsregeln
- Neue Logik in `src/lib/` mit Tests abdecken.
- Vor Abschluss: `npm run check` und `npm run test` müssen grün sein.
- Keine neuen Dependencies ohne Rückfrage.
- Keine Secrets im Code oder in Commits – `MONGODB_URI` nur in `.env` (lokal) bzw. in Netlify.
- Commits: Conventional Commits, z. B. `feat: Fragebogen speichert Profil`.
