// German UI labels for enum values (single source of truth for texts).
import type {
	Allergen,
	CookingStyle,
	Cuisine,
	Difficulty,
	Experience,
	Goal,
	MealType,
	Sex,
	Sport
} from '#lib/types.ts';

export const MEAL_TYPES: MealType[] = ['fruehstueck', 'mittag', 'snack', 'abend'];

export const mealLabel: Record<MealType, string> = {
	fruehstueck: 'Frühstück',
	mittag: 'Mittag',
	snack: 'Snack',
	abend: 'Abend'
};

export const cuisineLabel: Record<Cuisine, string> = {
	asiatisch: 'Asiatisch',
	italienisch: 'Italienisch',
	mediterran: 'Mediterran',
	schweizerisch: 'Schweizerisch',
	international: 'International'
};

export const difficultyLabel: Record<Difficulty, string> = {
	einfach: 'Einfach',
	mittel: 'Mittel',
	anspruchsvoll: 'Anspruchsvoll'
};

export const allergenLabel: Record<Allergen, string> = {
	laktose: 'Laktose',
	gluten: 'Gluten',
	nuesse: 'Nüsse'
};

export const goalLabel: Record<Goal, string> = {
	abnehmen: 'Abnehmen',
	halten: 'Gewicht halten',
	aufbauen: 'Muskelaufbau'
};

export const sexLabel: Record<Sex, string> = { m: 'Männlich', w: 'Weiblich', d: 'Divers' };

export const sportLabel: Record<Sport, string> = {
	kraft: 'Kraftsport',
	ausdauer: 'Ausdauer (Laufen, Velo …)',
	kampfsport: 'Kampfsport',
	teamsport: 'Teamsport (Fussball …)',
	andere: 'Andere Sportart'
};

export const experienceLabel: Record<Experience, string> = {
	einsteiger: 'Einsteiger:in',
	erfahren: 'Etwas Erfahrung',
	profi: 'Profi'
};

export const cookingStyleLabel: Record<CookingStyle, string> = {
	mealprep: 'Meal Prep',
	frisch: 'Täglich frisch',
	vorrat: 'Mit dem, was da ist'
};

export const DAY_SHORT = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'];
export const DAY_LONG = ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag', 'Sonntag'];

export const INGREDIENT_CATEGORIES = [
	'Fleisch und Fisch',
	'Gemüse und Obst',
	'Milchprodukte und Eier',
	'Brot und Getreide',
	'Vorrat',
	'Sonstiges'
];
