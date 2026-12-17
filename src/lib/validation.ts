// Validation of form input. Returns field errors with understandable German messages.
import type {
	Allergen,
	CookingStyle,
	Cuisine,
	Difficulty,
	Experience,
	Goal,
	Ingredient,
	MealType,
	ProfileInput,
	Sex,
	Sport
} from '#lib/types.ts';
import {
	allergenLabel,
	cookingStyleLabel,
	cuisineLabel,
	difficultyLabel,
	experienceLabel,
	goalLabel,
	mealLabel,
	sexLabel,
	sportLabel
} from '#lib/labels.ts';
import { formatIngredientLine, parseIngredientLine } from '#lib/ingredients.ts';
import type { Recipe } from '#lib/types.ts';

export type FieldErrors = Record<string, string>;

const oneOf = <T extends string>(value: unknown, allowed: Record<T, string>): T | null =>
	typeof value === 'string' && value in allowed ? (value as T) : null;

const manyOf = <T extends string>(values: unknown[], allowed: Record<T, string>): T[] =>
	values.filter((v): v is T => typeof v === 'string' && v in allowed);

function numberInRange(raw: FormDataEntryValue | null, min: number, max: number): number | null {
	if (raw === null || String(raw).trim() === '') return null;
	const n = Number(String(raw).replace(',', '.'));
	return Number.isFinite(n) && n >= min && n <= max ? n : null;
}

/** Which questionnaire step (1–6) each field belongs to – used to jump to the first error. */
export const PROFILE_FIELD_STEP: Record<string, number> = {
	goal: 1, sex: 2, age: 2, heightCm: 2, weightKg: 2, sport: 3, trainingDays: 3,
	experience: 4, allergies: 5, cuisines: 5, cookingStyle: 6
};

export function parseProfileForm(form: FormData): { data?: ProfileInput; errors: FieldErrors } {
	const errors: FieldErrors = {};

	const goal = oneOf<Goal>(form.get('goal'), goalLabel);
	if (!goal) errors.goal = 'Bitte wähle ein Ziel.';

	const sex = oneOf<Sex>(form.get('sex'), sexLabel);
	if (!sex) errors.sex = 'Bitte wähle eine Angabe.';

	const age = numberInRange(form.get('age'), 14, 99);
	if (age === null) errors.age = 'Bitte ein Alter zwischen 14 und 99 Jahren eingeben.';

	const heightCm = numberInRange(form.get('heightCm'), 120, 230);
	if (heightCm === null) errors.heightCm = 'Bitte eine Grösse zwischen 120 und 230 cm eingeben.';

	const weightKg = numberInRange(form.get('weightKg'), 30, 250);
	if (weightKg === null) errors.weightKg = 'Bitte ein Gewicht zwischen 30 und 250 kg eingeben.';

	const sport = oneOf<Sport>(form.get('sport'), sportLabel);
	if (!sport) errors.sport = 'Bitte wähle deine Sportart.';

	const trainingDays = [...new Set(form.getAll('trainingDays').map(Number))]
		.filter((d) => Number.isInteger(d) && d >= 0 && d <= 6)
		.sort();
	if (trainingDays.length === 0) errors.trainingDays = 'Bitte mindestens einen Trainingstag wählen.';

	const experience = oneOf<Experience>(form.get('experience'), experienceLabel);
	if (!experience) errors.experience = 'Bitte wähle deine Kocherfahrung.';

	const vegetarian = form.get('vegetarian') === 'on';
	const allergies = manyOf<Allergen>(form.getAll('allergies'), allergenLabel);
	const cuisines = manyOf<Cuisine>(form.getAll('cuisines'), cuisineLabel);

	const cookingStyle = oneOf<CookingStyle>(form.get('cookingStyle'), cookingStyleLabel);
	if (!cookingStyle) errors.cookingStyle = 'Bitte wähle deinen Kochstil.';

	if (Object.keys(errors).length > 0) return { errors };
	return {
		errors,
		data: {
			goal: goal!, sex: sex!, age: age!, heightCm: heightCm!, weightKg: weightKg!, sport: sport!,
			trainingDays, experience: experience!, vegetarian, allergies, cuisines, cookingStyle: cookingStyle!
		}
	};
}

export interface RecipeInput {
	name: string;
	mealType: MealType;
	cuisine: Cuisine;
	durationMin: number;
	difficulty: Difficulty;
	kcal: number;
	protein: number;
	carbs: number;
	fat: number;
	vegetarian: boolean;
	ingredients: Ingredient[];
	steps: string[];
}

const lines = (raw: FormDataEntryValue | null) =>
	String(raw ?? '')
		.split('\n')
		.map((l) => l.replace(/^\s*\d+[.)]\s*/, '').trim())
		.filter(Boolean);

export function parseRecipeForm(form: FormData): { data?: RecipeInput; errors: FieldErrors } {
	const errors: FieldErrors = {};

	const name = String(form.get('name') ?? '').trim();
	if (name.length < 3) errors.name = 'Bitte einen Namen mit mindestens 3 Zeichen eingeben.';
	else if (name.length > 60) errors.name = 'Der Name darf höchstens 60 Zeichen lang sein.';

	const mealType = oneOf<MealType>(form.get('mealType'), mealLabel);
	if (!mealType) errors.mealType = 'Bitte wähle eine Mahlzeit.';

	const cuisine = oneOf<Cuisine>(form.get('cuisine'), cuisineLabel);
	if (!cuisine) errors.cuisine = 'Bitte wähle eine Küche.';

	const durationMin = numberInRange(form.get('durationMin'), 1, 300);
	if (durationMin === null) errors.durationMin = 'Bitte eine Dauer zwischen 1 und 300 Minuten eingeben.';

	const difficulty = oneOf<Difficulty>(form.get('difficulty'), difficultyLabel);
	if (!difficulty) errors.difficulty = 'Bitte wähle eine Schwierigkeit.';

	const kcal = numberInRange(form.get('kcal'), 10, 3000);
	if (kcal === null) errors.kcal = 'Bitte Kalorien zwischen 10 und 3000 eingeben.';

	const protein = numberInRange(form.get('protein'), 0, 300);
	const carbs = numberInRange(form.get('carbs'), 0, 500);
	const fat = numberInRange(form.get('fat'), 0, 300);
	if (protein === null || carbs === null || fat === null)
		errors.macros = 'Bitte Protein, Kohlenhydrate und Fett in Gramm eingeben (0 ist erlaubt).';
	else if (kcal !== null) {
		const fromMacros = protein * 4 + carbs * 4 + fat * 9;
		if (Math.abs(fromMacros - kcal) > kcal * 0.35)
			errors.macros = `Die Nährwerte ergeben ca. ${Math.round(fromMacros)} kcal – das passt nicht zu ${kcal} kcal. Bitte prüfen.`;
	}

	const ingredients = lines(form.get('ingredients'))
		.map(parseIngredientLine)
		.filter((i): i is Ingredient => i !== null);
	if (ingredients.length === 0) errors.ingredients = 'Bitte mindestens eine Zutat eingeben (eine pro Zeile).';

	const steps = lines(form.get('steps'));
	if (steps.length === 0) errors.steps = 'Bitte mindestens einen Zubereitungsschritt eingeben.';

	if (Object.keys(errors).length > 0) return { errors };
	return {
		errors,
		data: {
			name, mealType: mealType!, cuisine: cuisine!, durationMin: durationMin!, difficulty: difficulty!,
			kcal: kcal!, protein: protein!, carbs: carbs!, fat: fat!, vegetarian: form.get('vegetarian') === 'on',
			ingredients, steps
		}
	};
}

/** Text values of a submitted form, sent back after a validation error so nothing has to be typed again. */
export function formValues(form: FormData): Record<string, string> {
	return Object.fromEntries([...form.entries()].filter(([, v]) => typeof v === 'string') as [string, string][]);
}

/** Pre-fills the recipe form with an existing recipe (same field names as parseRecipeForm reads). */
export function recipeToFormValues(r: Recipe): Record<string, string> {
	return {
		name: r.name,
		mealType: r.mealType,
		cuisine: r.cuisine,
		durationMin: String(r.durationMin),
		difficulty: r.difficulty,
		kcal: String(r.kcal),
		protein: String(r.protein),
		carbs: String(r.carbs),
		fat: String(r.fat),
		vegetarian: r.vegetarian ? 'on' : '',
		ingredients: r.ingredients.map(formatIngredientLine).join('\n'),
		steps: r.steps.join('\n')
	};
}
