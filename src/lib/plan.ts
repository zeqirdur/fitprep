// Rule-based plan generation (no AI). Pure functions so they can be unit-tested.
import type {
	Difficulty,
	MealType,
	PlanDay,
	ProfileInput,
	Recipe,
	Targets
} from '#lib/types.ts';
import { MEAL_TYPES } from '#lib/labels.ts';

/** Share of the daily calories per meal. */
export const MEAL_SHARE: Record<MealType, number> = {
	fruehstueck: 0.25,
	mittag: 0.35,
	snack: 0.1,
	abend: 0.3
};

const GOAL_ADJUSTMENT = { abnehmen: -400, halten: 0, aufbauen: 300 } as const;
export const TRAINING_BONUS = 300;
const ACTIVITY_FACTOR = 1.45;

const roundTo50 = (n: number) => Math.round(n / 50) * 50;

/** Basal metabolic rate (Mifflin-St Jeor). */
export function basalMetabolicRate(p: Pick<ProfileInput, 'sex' | 'age' | 'heightCm' | 'weightKg'>) {
	const base = 10 * p.weightKg + 6.25 * p.heightCm - 5 * p.age;
	const sexOffset = p.sex === 'm' ? 5 : p.sex === 'w' ? -161 : -78;
	return base + sexOffset;
}

/** Daily calorie targets for rest days and training days. */
export function calculateTargets(p: ProfileInput): Targets {
	const restDay = Math.max(1200, roundTo50(basalMetabolicRate(p) * ACTIVITY_FACTOR + GOAL_ADJUSTMENT[p.goal]));
	return { restDay, trainingDay: restDay + TRAINING_BONUS };
}

const allowedDifficulties: Record<ProfileInput['experience'], Difficulty[]> = {
	einsteiger: ['einfach'],
	erfahren: ['einfach', 'mittel'],
	profi: ['einfach', 'mittel', 'anspruchsvoll']
};

/** Recipes that fit the dietary restrictions and cooking experience. */
export function suitableRecipes(p: ProfileInput, recipes: Recipe[], mealType: MealType): Recipe[] {
	const ofType = recipes.filter((r) => r.mealType === mealType);
	const safe = ofType.filter(
		(r) => (!p.vegetarian || r.vegetarian) && !r.allergens.some((a) => p.allergies.includes(a))
	);
	const fitting = safe.filter((r) => allowedDifficulties[p.experience].includes(r.difficulty));
	// Restrictions (vegetarian, allergies) are never relaxed; difficulty is relaxed if nothing fits.
	return fitting.length > 0 ? fitting : safe;
}

/** Picks the best recipe: close to the calorie target, preferred cuisine, little repetition. */
export function pickRecipe(
	candidates: Recipe[],
	targetKcal: number,
	preferred: string[],
	usage: Map<string, number>
): Recipe | undefined {
	let best: Recipe | undefined;
	let bestScore = Infinity;
	for (const r of candidates) {
		const kcalDiff = Math.abs(r.kcal - targetKcal) / targetKcal;
		const cuisineBonus = preferred.includes(r.cuisine) ? 0.15 : 0;
		const repetition = (usage.get(r._id) ?? 0) * 0.35;
		const score = kcalDiff - cuisineBonus + repetition;
		if (score < bestScore) {
			bestScore = score;
			best = r;
		}
	}
	return best;
}

/**
 * Builds a 7-day plan (Monday–Sunday) with four meals per day.
 * Meal prep: lunch and dinner are repeated in blocks (Mo–Mi, Do–Fr, Sa–So) to cook in advance.
 */
export function generatePlan(p: ProfileInput, recipes: Recipe[]): { targets: Targets; plan: PlanDay[] } {
	const targets = calculateTargets(p);
	const usage = new Map<string, number>();
	const prepBlockStart = [0, 0, 0, 3, 3, 5, 5];
	const plan: PlanDay[] = [];

	for (let day = 0; day < 7; day++) {
		const training = p.trainingDays.includes(day);
		const targetKcal = training ? targets.trainingDay : targets.restDay;
		const meals = MEAL_TYPES.flatMap((mealType) => {
			const isPrepMeal = p.cookingStyle === 'mealprep' && (mealType === 'mittag' || mealType === 'abend');
			if (isPrepMeal && prepBlockStart[day] !== day) {
				const first = plan[prepBlockStart[day]].meals.find((m) => m.mealType === mealType);
				if (first) return [{ mealType, recipeId: first.recipeId, done: false }];
			}
			const candidates = suitableRecipes(p, recipes, mealType);
			const recipe = pickRecipe(candidates, targetKcal * MEAL_SHARE[mealType], p.cuisines, usage);
			if (!recipe) return [];
			usage.set(recipe._id, (usage.get(recipe._id) ?? 0) + 1);
			return [{ mealType, recipeId: recipe._id, done: false }];
		});
		plan.push({ day, training, targetKcal, meals });
	}
	return { targets, plan };
}

/** Monday-based weekday index (0 = Monday) for a date. */
export function weekdayIndex(date: Date): number {
	return (date.getDay() + 6) % 7;
}

/** ISO calendar week number. */
export function isoWeek(date: Date): number {
	const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
	const dayNum = d.getUTCDay() || 7;
	d.setUTCDate(d.getUTCDate() + 4 - dayNum);
	const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
	return Math.ceil(((d.getTime() - yearStart.getTime()) / 86400000 + 1) / 7);
}

/** Dates (Monday–Sunday) of the week that contains the given date. */
export function weekDates(date: Date): Date[] {
	const monday = new Date(date);
	monday.setDate(date.getDate() - weekdayIndex(date));
	return Array.from({ length: 7 }, (_, i) => {
		const d = new Date(monday);
		d.setDate(monday.getDate() + i);
		return d;
	});
}
