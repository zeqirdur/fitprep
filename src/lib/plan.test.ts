import { describe, expect, it } from 'vitest';
import { calculateTargets, generatePlan, suitableRecipes, isoWeek, weekdayIndex } from './plan.ts';
import { SEED_RECIPES } from './data/recipes.ts';
import type { ProfileInput } from './types.ts';

const base: ProfileInput = {
	goal: 'halten',
	sex: 'm',
	age: 22,
	heightCm: 180,
	weightKg: 75,
	sport: 'kraft',
	trainingDays: [1, 3, 5],
	experience: 'erfahren',
	vegetarian: false,
	allergies: [],
	cuisines: [],
	cookingStyle: 'frisch'
};

describe('calculateTargets', () => {
	it('berechnet Ruhetag und Trainingstag (+300 kcal)', () => {
		const t = calculateTargets(base);
		// BMR = 750 + 1125 - 110 + 5 = 1770 → × 1.45 = 2566.5 → gerundet 2550
		expect(t.restDay).toBe(2550);
		expect(t.trainingDay).toBe(2850);
	});

	it('zieht beim Abnehmen 400 kcal ab und addiert beim Aufbau 300 kcal', () => {
		expect(calculateTargets({ ...base, goal: 'abnehmen' }).restDay).toBe(2150);
		expect(calculateTargets({ ...base, goal: 'aufbauen' }).restDay).toBe(2850);
	});

	it('geht nie unter 1200 kcal', () => {
		const t = calculateTargets({ ...base, sex: 'w', age: 99, heightCm: 120, weightKg: 30, goal: 'abnehmen' });
		expect(t.restDay).toBe(1200);
	});
});

describe('generatePlan', () => {
	it('erstellt 7 Tage mit je 4 Mahlzeiten', () => {
		const { plan } = generatePlan(base, SEED_RECIPES);
		expect(plan).toHaveLength(7);
		for (const day of plan) expect(day.meals.map((m) => m.mealType)).toEqual(['fruehstueck', 'mittag', 'snack', 'abend']);
	});

	it('markiert Trainingstage und setzt dort das höhere Kalorienziel', () => {
		const { plan, targets } = generatePlan(base, SEED_RECIPES);
		expect(plan[1].training).toBe(true);
		expect(plan[1].targetKcal).toBe(targets.trainingDay);
		expect(plan[0].training).toBe(false);
		expect(plan[0].targetKcal).toBe(targets.restDay);
	});

	it('schlägt Vegetarier:innen nur vegetarische Rezepte vor', () => {
		const { plan } = generatePlan({ ...base, vegetarian: true }, SEED_RECIPES);
		const ids = plan.flatMap((d) => d.meals.map((m) => m.recipeId));
		for (const id of ids) expect(SEED_RECIPES.find((r) => r._id === id)?.vegetarian).toBe(true);
	});

	it('schlägt nie Rezepte mit Unverträglichkeiten vor', () => {
		const { plan } = generatePlan({ ...base, allergies: ['laktose', 'gluten'] }, SEED_RECIPES);
		const ids = plan.flatMap((d) => d.meals.map((m) => m.recipeId));
		for (const id of ids) {
			const r = SEED_RECIPES.find((x) => x._id === id)!;
			expect(r.allergens).not.toContain('laktose');
			expect(r.allergens).not.toContain('gluten');
		}
	});

	it('wiederholt bei Meal Prep Mittag und Abend in Blöcken (Mo–Mi gleich)', () => {
		const { plan } = generatePlan({ ...base, cookingStyle: 'mealprep' }, SEED_RECIPES);
		const lunch = (d: number) => plan[d].meals.find((m) => m.mealType === 'mittag')!.recipeId;
		expect(lunch(1)).toBe(lunch(0));
		expect(lunch(2)).toBe(lunch(0));
		expect(lunch(4)).toBe(lunch(3));
	});

	it('bringt bei täglich frisch Abwechslung (nicht jeden Tag dasselbe Mittagessen)', () => {
		const { plan } = generatePlan(base, SEED_RECIPES);
		const lunches = new Set(plan.map((d) => d.meals.find((m) => m.mealType === 'mittag')!.recipeId));
		expect(lunches.size).toBeGreaterThan(1);
	});

	it('liefert leere Mahlzeiten statt eines Fehlers, wenn keine Rezepte vorhanden sind', () => {
		const { plan } = generatePlan(base, []);
		expect(plan.every((d) => d.meals.length === 0)).toBe(true);
	});
});

describe('suitableRecipes', () => {
	it('gibt Einsteiger:innen nur einfache Rezepte', () => {
		const list = suitableRecipes({ ...base, experience: 'einsteiger' }, SEED_RECIPES, 'abend');
		expect(list.length).toBeGreaterThan(0);
		expect(list.every((r) => r.difficulty === 'einfach')).toBe(true);
	});
});

describe('Datumshilfen', () => {
	it('weekdayIndex: Montag = 0, Sonntag = 6', () => {
		expect(weekdayIndex(new Date(2026, 10, 30))).toBe(0); // Mo 30.11.2026
		expect(weekdayIndex(new Date(2026, 11, 6))).toBe(6); // So 6.12.2026
	});
	it('isoWeek: 1.12.2026 liegt in KW 49', () => {
		expect(isoWeek(new Date(2026, 11, 1))).toBe(49);
	});
});
