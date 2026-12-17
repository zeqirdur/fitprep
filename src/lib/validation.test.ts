import { describe, expect, it } from 'vitest';
import { SEED_RECIPES } from './data/recipes.ts';
import { parseProfileForm, parseRecipeForm, recipeToFormValues } from './validation.ts';

const fd = (entries: [string, string][]) => {
	const f = new FormData();
	for (const [k, v] of entries) f.append(k, v);
	return f;
};

describe('parseProfileForm', () => {
	const valid: [string, string][] = [
		['goal', 'aufbauen'], ['sex', 'm'], ['age', '22'], ['heightCm', '180'], ['weightKg', '75,5'],
		['sport', 'kampfsport'], ['trainingDays', '0'], ['trainingDays', '3'], ['experience', 'erfahren'],
		['allergies', 'laktose'], ['cuisines', 'asiatisch'], ['cookingStyle', 'mealprep']
	];

	it('akzeptiert gültige Angaben (Komma als Dezimaltrennzeichen)', () => {
		const { data, errors } = parseProfileForm(fd(valid));
		expect(errors).toEqual({});
		expect(data?.weightKg).toBe(75.5);
		expect(data?.trainingDays).toEqual([0, 3]);
	});

	it('meldet Gewicht ausserhalb 30–250 kg', () => {
		const { errors } = parseProfileForm(fd(valid.map(([k, v]) => [k, k === 'weightKg' ? '20' : v])));
		expect(errors.weightKg).toMatch(/30 und 250/);
	});

	it('verlangt mindestens einen Trainingstag', () => {
		const { errors } = parseProfileForm(fd(valid.filter(([k]) => k !== 'trainingDays')));
		expect(errors.trainingDays).toBeDefined();
	});

	it('ignoriert unbekannte Werte', () => {
		const { errors } = parseProfileForm(fd(valid.map(([k, v]) => [k, k === 'goal' ? 'hack' : v])));
		expect(errors.goal).toBeDefined();
	});
});

describe('parseRecipeForm', () => {
	const valid: [string, string][] = [
		['name', 'Protein-Pancakes'], ['mealType', 'fruehstueck'], ['cuisine', 'international'],
		['durationMin', '15'], ['difficulty', 'einfach'], ['kcal', '550'], ['protein', '38'],
		['carbs', '65'], ['fat', '14'], ['ingredients', '2 Eier\n40 g Haferflocken\n1 Banane'],
		['steps', '1. Alles mixen.\n2. Backen.']
	];

	it('akzeptiert ein gültiges Rezept und zerlegt die Zutaten', () => {
		const { data, errors } = parseRecipeForm(fd(valid));
		expect(errors).toEqual({});
		expect(data?.ingredients[1]).toMatchObject({ amount: 40, unit: 'g', name: 'Haferflocken' });
		expect(data?.steps).toEqual(['Alles mixen.', 'Backen.']);
	});

	it('meldet fehlende Pflichtfelder', () => {
		const { errors } = parseRecipeForm(fd([['name', 'ab']]));
		expect(Object.keys(errors)).toEqual(
			expect.arrayContaining(['name', 'mealType', 'durationMin', 'kcal', 'ingredients', 'steps'])
		);
	});

	it('erkennt Nährwerte, die nicht zu den Kalorien passen', () => {
		const { errors } = parseRecipeForm(fd(valid.map(([k, v]) => [k, k === 'kcal' ? '1500' : v])));
		expect(errors.macros).toMatch(/passt nicht/);
	});
});

describe('recipeToFormValues', () => {
	it('füllt das Formular so, dass das Rezept unverändert wieder eingelesen wird', () => {
		for (const recipe of SEED_RECIPES) {
			const form = new FormData();
			for (const [k, v] of Object.entries(recipeToFormValues(recipe))) if (v) form.set(k, v);
			const { data, errors } = parseRecipeForm(form);
			expect(errors).toEqual({});
			expect(data!.ingredients.map(({ name, amount, unit }) => ({ name, amount, unit }))).toEqual(
				recipe.ingredients.map(({ name, amount, unit }) => ({ name, amount, unit }))
			);
			expect(data).toMatchObject({ name: recipe.name, kcal: recipe.kcal, steps: recipe.steps, vegetarian: recipe.vegetarian });
		}
	});
});
