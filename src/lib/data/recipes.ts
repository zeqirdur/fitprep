// Built-in sample recipes (own simple recipes, written for this prototype).
// Loaded into MongoDB automatically if the recipes collection is empty.
import type { Ingredient, Recipe } from '#lib/types.ts';

const FF = 'Fleisch und Fisch';
const GO = 'Gemüse und Obst';
const ME = 'Milchprodukte und Eier';
const BG = 'Brot und Getreide';
const VO = 'Vorrat';

const i = (amount: number | null, unit: string, name: string, category: string): Ingredient => ({
	amount,
	unit,
	name,
	category
});

type Seed = Omit<Recipe, 'ownerId' | 'createdAt'>;

const seeds: Seed[] = [
	// ---------- Frühstück ----------
	{
		_id: 'overnight-oats',
		name: 'Overnight Oats mit Beeren',
		mealType: 'fruehstueck', cuisine: 'international', durationMin: 10, difficulty: 'einfach',
		kcal: 520, protein: 28, carbs: 70, fat: 14, vegetarian: true, allergens: ['laktose', 'gluten'],
		ingredients: [
			i(60, 'g', 'Haferflocken', BG), i(200, 'g', 'Joghurt nature', ME), i(100, 'ml', 'Milch', ME),
			i(80, 'g', 'Beeren', GO), i(1, 'TL', 'Honig', VO)
		],
		steps: ['Haferflocken, Joghurt und Milch in einem Glas mischen.', 'Über Nacht im Kühlschrank quellen lassen.', 'Am Morgen Beeren und Honig darübergeben.']
	},
	{
		_id: 'ruehrei-vollkornbrot',
		name: 'Rührei mit Vollkornbrot',
		mealType: 'fruehstueck', cuisine: 'schweizerisch', durationMin: 10, difficulty: 'einfach',
		kcal: 480, protein: 30, carbs: 38, fat: 22, vegetarian: true, allergens: ['gluten', 'laktose'],
		ingredients: [
			i(3, '', 'Eier', ME), i(2, 'Scheiben', 'Vollkornbrot', BG), i(10, 'g', 'Butter', ME), i(1, 'Bund', 'Schnittlauch', GO)
		],
		steps: ['Eier verquirlen und salzen.', 'Butter in der Pfanne schmelzen, Eier bei mittlerer Hitze stocken lassen.', 'Mit Schnittlauch bestreuen und mit Brot servieren.']
	},
	{
		_id: 'skyr-bowl',
		name: 'Skyr-Bowl mit Banane und Nüssen',
		mealType: 'fruehstueck', cuisine: 'international', durationMin: 5, difficulty: 'einfach',
		kcal: 450, protein: 35, carbs: 50, fat: 12, vegetarian: true, allergens: ['laktose', 'nuesse'],
		ingredients: [i(250, 'g', 'Skyr', ME), i(1, '', 'Banane', GO), i(20, 'g', 'Baumnüsse', VO), i(1, 'TL', 'Honig', VO)],
		steps: ['Skyr in eine Schale geben.', 'Banane in Scheiben schneiden und darauf verteilen.', 'Nüsse hacken, darüberstreuen und mit Honig beträufeln.']
	},
	{
		_id: 'protein-pancakes',
		name: 'Protein-Pancakes',
		mealType: 'fruehstueck', cuisine: 'international', durationMin: 15, difficulty: 'einfach',
		kcal: 550, protein: 38, carbs: 65, fat: 14, vegetarian: true, allergens: ['gluten', 'laktose'],
		ingredients: [i(2, '', 'Eier', ME), i(40, 'g', 'Haferflocken', BG), i(1, '', 'Banane', GO), i(150, 'g', 'Magerquark', ME), i(80, 'g', 'Beeren', GO)],
		steps: ['Eier, Haferflocken, Banane und Quark zu einem Teig mixen.', 'Kleine Pancakes in einer beschichteten Pfanne beidseitig backen.', 'Mit Beeren servieren.']
	},
	{
		_id: 'tofu-scramble',
		name: 'Tofu-Scramble mit Spinat',
		mealType: 'fruehstueck', cuisine: 'international', durationMin: 15, difficulty: 'einfach',
		kcal: 400, protein: 28, carbs: 18, fat: 24, vegetarian: true, allergens: [],
		ingredients: [i(200, 'g', 'Tofu nature', VO), i(80, 'g', 'Blattspinat', GO), i(0.5, '', 'Zwiebel', GO), i(1, 'EL', 'Olivenöl', VO), i(1, 'TL', 'Kurkuma', VO)],
		steps: ['Zwiebel fein hacken und im Öl andünsten.', 'Tofu mit der Gabel zerdrücken, mit Kurkuma in die Pfanne geben und 5 Minuten braten.', 'Spinat dazugeben, zusammenfallen lassen und würzen.']
	},
	{
		_id: 'birchermueesli',
		name: 'Birchermüesli',
		mealType: 'fruehstueck', cuisine: 'schweizerisch', durationMin: 10, difficulty: 'einfach',
		kcal: 500, protein: 20, carbs: 72, fat: 14, vegetarian: true, allergens: ['laktose', 'gluten', 'nuesse'],
		ingredients: [i(50, 'g', 'Haferflocken', BG), i(150, 'g', 'Joghurt nature', ME), i(1, '', 'Apfel', GO), i(15, 'g', 'Haselnüsse', VO), i(50, 'ml', 'Milch', ME)],
		steps: ['Haferflocken mit Milch und Joghurt mischen.', 'Apfel an der Bircherraffel dazureiben.', 'Haselnüsse hacken und darüberstreuen.']
	},
	{
		_id: 'shakshuka',
		name: 'Shakshuka',
		mealType: 'fruehstueck', cuisine: 'mediterran', durationMin: 25, difficulty: 'mittel',
		kcal: 430, protein: 24, carbs: 28, fat: 24, vegetarian: true, allergens: [],
		ingredients: [i(3, '', 'Eier', ME), i(1, 'Dose', 'gehackte Tomaten', VO), i(1, '', 'Peperoni', GO), i(0.5, '', 'Zwiebel', GO), i(1, 'EL', 'Olivenöl', VO)],
		steps: ['Zwiebel und Peperoni klein schneiden und im Öl andünsten.', 'Tomaten dazugeben und 10 Minuten köcheln lassen.', 'Mulden formen, Eier hineinschlagen und zugedeckt stocken lassen.']
	},

	// ---------- Mittag ----------
	{
		_id: 'poulet-bowl-brokkoli',
		name: 'Poulet-Bowl mit Brokkoli',
		mealType: 'mittag', cuisine: 'asiatisch', durationMin: 25, difficulty: 'einfach',
		kcal: 680, protein: 48, carbs: 78, fat: 18, vegetarian: false, allergens: [],
		ingredients: [i(150, 'g', 'Pouletbrust', FF), i(80, 'g', 'Reis', VO), i(150, 'g', 'Brokkoli', GO), i(0.5, '', 'Peperoni', GO), i(1, 'EL', 'Sojasauce', VO)],
		steps: ['Reis nach Packung kochen.', 'Poulet würfeln und anbraten.', 'Brokkoli und Peperoni kurz mitbraten, mit Sojasauce ablöschen und auf dem Reis anrichten.']
	},
	{
		_id: 'teriyaki-lachs-bowl',
		name: 'Teriyaki-Lachs-Bowl',
		mealType: 'mittag', cuisine: 'asiatisch', durationMin: 20, difficulty: 'einfach',
		kcal: 660, protein: 40, carbs: 70, fat: 22, vegetarian: false, allergens: ['gluten'],
		ingredients: [i(130, 'g', 'Lachsfilet', FF), i(80, 'g', 'Reis', VO), i(100, 'g', 'Edamame', GO), i(0.5, '', 'Gurke', GO), i(2, 'EL', 'Teriyakisauce', VO)],
		steps: ['Reis kochen.', 'Lachs in der Pfanne beidseitig braten und mit Teriyakisauce glasieren.', 'Mit Edamame und Gurke auf dem Reis anrichten.']
	},
	{
		_id: 'pasta-pesto-poulet',
		name: 'Pasta Pesto mit Poulet',
		mealType: 'mittag', cuisine: 'italienisch', durationMin: 20, difficulty: 'einfach',
		kcal: 700, protein: 45, carbs: 80, fat: 22, vegetarian: false, allergens: ['gluten', 'laktose', 'nuesse'],
		ingredients: [i(90, 'g', 'Vollkornpasta', BG), i(130, 'g', 'Pouletbrust', FF), i(2, 'EL', 'Pesto', VO), i(100, 'g', 'Cherrytomaten', GO), i(15, 'g', 'Parmesan', ME)],
		steps: ['Pasta al dente kochen.', 'Poulet in Streifen schneiden und anbraten.', 'Alles mit Pesto und halbierten Tomaten mischen, Parmesan darüberreiben.']
	},
	{
		_id: 'tofu-gemuese-bowl',
		name: 'Tofu-Gemüse-Bowl',
		mealType: 'mittag', cuisine: 'asiatisch', durationMin: 25, difficulty: 'einfach',
		kcal: 650, protein: 30, carbs: 80, fat: 20, vegetarian: true, allergens: ['gluten'],
		ingredients: [i(180, 'g', 'Tofu nature', VO), i(80, 'g', 'Reis', VO), i(1, '', 'Rüebli', GO), i(150, 'g', 'Brokkoli', GO), i(1, 'EL', 'Sojasauce', VO)],
		steps: ['Reis kochen.', 'Tofu würfeln und knusprig braten.', 'Gemüse kurz mitbraten, mit Sojasauce würzen und anrichten.']
	},
	{
		_id: 'chili-sin-carne',
		name: 'Chili sin Carne',
		mealType: 'mittag', cuisine: 'international', durationMin: 35, difficulty: 'mittel',
		kcal: 620, protein: 30, carbs: 85, fat: 14, vegetarian: true, allergens: [],
		ingredients: [i(1, 'Dose', 'Kidneybohnen', VO), i(1, 'Dose', 'gehackte Tomaten', VO), i(100, 'g', 'Mais', VO), i(1, '', 'Peperoni', GO), i(60, 'g', 'Reis', VO)],
		steps: ['Peperoni würfeln und andünsten.', 'Bohnen, Mais und Tomaten dazugeben, würzen und 20 Minuten köcheln.', 'Mit Reis servieren.']
	},
	{
		_id: 'rindsgeschnetzeltes',
		name: 'Rindsgeschnetzeltes mit Reis',
		mealType: 'mittag', cuisine: 'schweizerisch', durationMin: 30, difficulty: 'mittel',
		kcal: 750, protein: 50, carbs: 75, fat: 25, vegetarian: false, allergens: ['laktose'],
		ingredients: [i(150, 'g', 'Rindsgeschnetzeltes', FF), i(80, 'g', 'Reis', VO), i(150, 'g', 'Champignons', GO), i(50, 'ml', 'Halbrahm', ME), i(0.5, '', 'Zwiebel', GO)],
		steps: ['Reis kochen.', 'Fleisch portionenweise scharf anbraten, herausnehmen.', 'Zwiebel und Champignons andünsten, Rahm dazugeben, Fleisch kurz darin erwärmen.']
	},
	{
		_id: 'quinoa-salat-feta',
		name: 'Quinoa-Salat mit Feta',
		mealType: 'mittag', cuisine: 'mediterran', durationMin: 20, difficulty: 'einfach',
		kcal: 600, protein: 25, carbs: 65, fat: 26, vegetarian: true, allergens: ['laktose'],
		ingredients: [i(80, 'g', 'Quinoa', VO), i(60, 'g', 'Feta', ME), i(0.5, '', 'Gurke', GO), i(100, 'g', 'Cherrytomaten', GO), i(1, 'EL', 'Olivenöl', VO)],
		steps: ['Quinoa nach Packung kochen und abkühlen lassen.', 'Gemüse klein schneiden, Feta zerbröseln.', 'Alles mit Olivenöl, Salz und Pfeffer mischen.']
	},
	{
		_id: 'pilzrisotto',
		name: 'Pilzrisotto',
		mealType: 'mittag', cuisine: 'italienisch', durationMin: 40, difficulty: 'anspruchsvoll',
		kcal: 680, protein: 20, carbs: 95, fat: 22, vegetarian: true, allergens: ['laktose'],
		ingredients: [i(90, 'g', 'Risottoreis', VO), i(200, 'g', 'Champignons', GO), i(30, 'g', 'Parmesan', ME), i(5, 'dl', 'Gemüsebouillon', VO), i(0.5, '', 'Zwiebel', GO)],
		steps: ['Zwiebel andünsten, Reis glasig dünsten.', 'Nach und nach heisse Bouillon dazugeben und unter Rühren 18 Minuten garen.', 'Pilze separat braten, mit Parmesan unter den Risotto ziehen.']
	},

	// ---------- Snack ----------
	{
		_id: 'quark-banane-nuesse',
		name: 'Quark mit Banane und Nüssen',
		mealType: 'snack', cuisine: 'international', durationMin: 5, difficulty: 'einfach',
		kcal: 480, protein: 30, carbs: 45, fat: 18, vegetarian: true, allergens: ['laktose', 'nuesse'],
		ingredients: [i(250, 'g', 'Magerquark', ME), i(1, '', 'Banane', GO), i(25, 'g', 'Baumnüsse', VO)],
		steps: ['Quark glatt rühren.', 'Banane schneiden, Nüsse hacken und darübergeben.']
	},
	{
		_id: 'hummus-gemuesesticks',
		name: 'Hummus mit Gemüsesticks',
		mealType: 'snack', cuisine: 'mediterran', durationMin: 5, difficulty: 'einfach',
		kcal: 250, protein: 9, carbs: 22, fat: 14, vegetarian: true, allergens: [],
		ingredients: [i(80, 'g', 'Hummus', VO), i(1, '', 'Rüebli', GO), i(0.5, '', 'Gurke', GO)],
		steps: ['Gemüse in Stängel schneiden.', 'Mit Hummus zum Dippen servieren.']
	},
	{
		_id: 'proteinshake-banane',
		name: 'Proteinshake mit Banane',
		mealType: 'snack', cuisine: 'international', durationMin: 3, difficulty: 'einfach',
		kcal: 300, protein: 30, carbs: 35, fat: 5, vegetarian: true, allergens: ['laktose'],
		ingredients: [i(30, 'g', 'Proteinpulver', VO), i(250, 'ml', 'Milch', ME), i(1, '', 'Banane', GO)],
		steps: ['Alle Zutaten im Mixer 30 Sekunden mixen.']
	},
	{
		_id: 'apfel-erdnussbutter',
		name: 'Apfel mit Erdnussbutter',
		mealType: 'snack', cuisine: 'international', durationMin: 5, difficulty: 'einfach',
		kcal: 260, protein: 7, carbs: 28, fat: 14, vegetarian: true, allergens: ['nuesse'],
		ingredients: [i(1, '', 'Apfel', GO), i(20, 'g', 'Erdnussbutter', VO)],
		steps: ['Apfel in Schnitze schneiden.', 'Mit Erdnussbutter servieren.']
	},
	{
		_id: 'huettenkaese-reiswaffeln',
		name: 'Hüttenkäse auf Reiswaffeln',
		mealType: 'snack', cuisine: 'international', durationMin: 5, difficulty: 'einfach',
		kcal: 220, protein: 18, carbs: 24, fat: 5, vegetarian: true, allergens: ['laktose'],
		ingredients: [i(3, '', 'Reiswaffeln', BG), i(150, 'g', 'Hüttenkäse', ME), i(0.5, '', 'Gurke', GO)],
		steps: ['Hüttenkäse auf die Reiswaffeln streichen.', 'Mit Gurkenscheiben belegen und pfeffern.']
	},
	{
		_id: 'edamame-snack',
		name: 'Edamame mit Meersalz',
		mealType: 'snack', cuisine: 'asiatisch', durationMin: 5, difficulty: 'einfach',
		kcal: 200, protein: 17, carbs: 12, fat: 9, vegetarian: true, allergens: [],
		ingredients: [i(150, 'g', 'Edamame', GO), i(null, '', 'Meersalz', VO)],
		steps: ['Edamame 4 Minuten in Salzwasser kochen.', 'Abgiessen und mit Meersalz bestreuen.']
	},

	// ---------- Abend ----------
	{
		_id: 'rotes-linsencurry',
		name: 'Rotes Linsencurry',
		mealType: 'abend', cuisine: 'asiatisch', durationMin: 30, difficulty: 'mittel',
		kcal: 720, protein: 30, carbs: 95, fat: 22, vegetarian: true, allergens: [],
		ingredients: [i(90, 'g', 'rote Linsen', VO), i(200, 'ml', 'Kokosmilch', VO), i(1, 'Dose', 'gehackte Tomaten', VO), i(80, 'g', 'Blattspinat', GO), i(1, 'EL', 'Currypaste', VO)],
		steps: ['Currypaste kurz anrösten.', 'Linsen, Tomaten und Kokosmilch dazugeben und 15 Minuten köcheln.', 'Spinat unterrühren und abschmecken.']
	},
	{
		_id: 'lachs-ofengemuese',
		name: 'Lachs mit Ofengemüse',
		mealType: 'abend', cuisine: 'mediterran', durationMin: 35, difficulty: 'einfach',
		kcal: 650, protein: 42, carbs: 45, fat: 32, vegetarian: false, allergens: [],
		ingredients: [i(150, 'g', 'Lachsfilet', FF), i(200, 'g', 'Kartoffeln', GO), i(1, '', 'Zucchetti', GO), i(1, '', 'Peperoni', GO), i(1, 'EL', 'Olivenöl', VO)],
		steps: ['Ofen auf 200 °C vorheizen.', 'Gemüse und Kartoffeln würfeln, mit Öl mischen und 20 Minuten backen.', 'Lachs dazulegen und weitere 12 Minuten backen.']
	},
	{
		_id: 'poulet-fajitas',
		name: 'Poulet-Fajitas',
		mealType: 'abend', cuisine: 'international', durationMin: 25, difficulty: 'einfach',
		kcal: 700, protein: 45, carbs: 70, fat: 24, vegetarian: false, allergens: ['gluten', 'laktose'],
		ingredients: [i(150, 'g', 'Pouletbrust', FF), i(2, '', 'Tortillas', BG), i(1, '', 'Peperoni', GO), i(0.5, '', 'Zwiebel', GO), i(2, 'EL', 'Sauerrahm', ME)],
		steps: ['Poulet, Peperoni und Zwiebel in Streifen schneiden.', 'Alles in der Pfanne kräftig anbraten und würzen.', 'In warmen Tortillas mit Sauerrahm servieren.']
	},
	{
		_id: 'spaghetti-bolognese',
		name: 'Vollkornspaghetti Bolognese',
		mealType: 'abend', cuisine: 'italienisch', durationMin: 35, difficulty: 'mittel',
		kcal: 760, protein: 45, carbs: 90, fat: 22, vegetarian: false, allergens: ['gluten'],
		ingredients: [i(100, 'g', 'Vollkornspaghetti', BG), i(130, 'g', 'Rindshackfleisch', FF), i(1, 'Dose', 'gehackte Tomaten', VO), i(1, '', 'Rüebli', GO), i(0.5, '', 'Zwiebel', GO)],
		steps: ['Zwiebel und Rüebli fein hacken und andünsten.', 'Hackfleisch krümelig braten, Tomaten dazugeben und 20 Minuten köcheln.', 'Spaghetti kochen und mit der Sauce servieren.']
	},
	{
		_id: 'omelett-ofenkartoffeln',
		name: 'Gemüse-Omelett mit Ofenkartoffeln',
		mealType: 'abend', cuisine: 'schweizerisch', durationMin: 30, difficulty: 'einfach',
		kcal: 560, protein: 30, carbs: 50, fat: 26, vegetarian: true, allergens: ['laktose'],
		ingredients: [i(3, '', 'Eier', ME), i(250, 'g', 'Kartoffeln', GO), i(1, '', 'Peperoni', GO), i(20, 'g', 'Reibkäse', ME), i(1, 'EL', 'Olivenöl', VO)],
		steps: ['Kartoffeln vierteln, mit Öl im Ofen bei 200 °C 25 Minuten backen.', 'Peperoni anbraten, verquirlte Eier darübergeben.', 'Mit Käse bestreuen und zugedeckt stocken lassen.']
	},
	{
		_id: 'thai-curry-poulet',
		name: 'Thai-Curry mit Poulet',
		mealType: 'abend', cuisine: 'asiatisch', durationMin: 30, difficulty: 'mittel',
		kcal: 690, protein: 42, carbs: 70, fat: 26, vegetarian: false, allergens: [],
		ingredients: [i(140, 'g', 'Pouletbrust', FF), i(70, 'g', 'Jasminreis', VO), i(150, 'ml', 'Kokosmilch', VO), i(150, 'g', 'Zuckerschoten', GO), i(1, 'EL', 'Currypaste', VO)],
		steps: ['Reis kochen.', 'Poulet anbraten, Currypaste kurz mitrösten.', 'Kokosmilch und Zuckerschoten dazugeben und 8 Minuten köcheln.']
	},
	{
		_id: 'gefuellte-peperoni',
		name: 'Gefüllte Peperoni',
		mealType: 'abend', cuisine: 'mediterran', durationMin: 45, difficulty: 'anspruchsvoll',
		kcal: 620, protein: 35, carbs: 55, fat: 26, vegetarian: false, allergens: ['laktose'],
		ingredients: [i(2, '', 'Peperoni', GO), i(120, 'g', 'Rindshackfleisch', FF), i(60, 'g', 'Reis', VO), i(40, 'g', 'Feta', ME), i(1, 'Dose', 'gehackte Tomaten', VO)],
		steps: ['Reis vorkochen, Hackfleisch anbraten und mit Reis und Feta mischen.', 'Peperoni halbieren und füllen.', 'Auf die Tomaten in eine Form legen und bei 200 °C 25 Minuten backen.']
	},
	{
		_id: 'tofu-nudel-pfanne',
		name: 'Tofu-Nudel-Pfanne',
		mealType: 'abend', cuisine: 'asiatisch', durationMin: 20, difficulty: 'einfach',
		kcal: 640, protein: 30, carbs: 80, fat: 20, vegetarian: true, allergens: ['gluten'],
		ingredients: [i(90, 'g', 'Mie-Nudeln', BG), i(150, 'g', 'Tofu nature', VO), i(150, 'g', 'Pak Choi', GO), i(1, '', 'Rüebli', GO), i(2, 'EL', 'Sojasauce', VO)],
		steps: ['Nudeln nach Packung kochen.', 'Tofu würfeln und anbraten, Gemüse dazugeben.', 'Nudeln untermischen und mit Sojasauce abschmecken.']
	}
];

export const SEED_RECIPES: Recipe[] = seeds.map((s) => ({ ...s, ownerId: null }));
