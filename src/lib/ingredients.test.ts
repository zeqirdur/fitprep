import { describe, expect, it } from 'vitest';
import { buildShoppingList, formatIngredientLine, parseIngredientLine, shoppingKey } from './ingredients.ts';
import { SEED_RECIPES } from './data/recipes.ts';

describe('parseIngredientLine', () => {
	it('liest Menge, Einheit und Name', () => {
		expect(parseIngredientLine('150 g Pouletbrust')).toMatchObject({ amount: 150, unit: 'g', name: 'Pouletbrust' });
		expect(parseIngredientLine('1,5 dl Milch')).toMatchObject({ amount: 1.5, unit: 'dl', name: 'Milch' });
	});
	it('funktioniert ohne Einheit und ohne Menge', () => {
		expect(parseIngredientLine('2 Eier')).toMatchObject({ amount: 2, unit: '', name: 'Eier' });
		expect(parseIngredientLine('Salz')).toMatchObject({ amount: null, name: 'Salz' });
	});
	it('ignoriert leere Zeilen', () => {
		expect(parseIngredientLine('   ')).toBeNull();
	});
});

describe('buildShoppingList', () => {
	it('zählt gleiche Zutaten zusammen und gruppiert nach Kategorie', () => {
		const bowl = SEED_RECIPES.find((r) => r._id === 'poulet-bowl-brokkoli')!;
		const groups = buildShoppingList([bowl, bowl]);
		const meat = groups.find((g) => g.category === 'Fleisch und Fisch')!;
		expect(meat.items[0]).toMatchObject({ name: 'Pouletbrust', amount: 300, unit: 'g' });
	});
	it('liefert eine leere Liste ohne Rezepte', () => {
		expect(buildShoppingList([])).toEqual([]);
	});
});

describe('formatIngredientLine', () => {
	it('ergibt wieder eine Zeile, die gleich eingelesen wird', () => {
		for (const line of ['150 g Pouletbrust', '1,5 dl Milch', '2 Eier', 'Salz', '½ Zitrone']) {
			const parsed = parseIngredientLine(line)!;
			expect(formatIngredientLine(parsed)).toBe(line);
			expect(parseIngredientLine(formatIngredientLine(parsed))).toEqual(parsed);
		}
	});
});

describe('shoppingKey', () => {
	it('ignoriert Gross-/Kleinschreibung und Leerzeichen, unterscheidet Einheiten', () => {
		expect(shoppingKey({ name: ' Reis', unit: 'g' })).toBe(shoppingKey({ name: 'reis', unit: 'g' }));
		expect(shoppingKey({ name: 'Milch', unit: 'dl' })).not.toBe(shoppingKey({ name: 'Milch', unit: 'ml' }));
	});
});
