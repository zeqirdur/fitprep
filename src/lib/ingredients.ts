// Parsing of free-text ingredient lines and shopping list aggregation.
import type { Ingredient, Recipe } from '#lib/types.ts';
import { INGREDIENT_CATEGORIES } from '#lib/labels.ts';

const UNITS = ['g', 'kg', 'ml', 'dl', 'l', 'EL', 'TL', 'Stk.', 'Prise', 'Bund', 'Dose', 'Scheibe', 'Scheiben'];

/**
 * Parses a line like "150 g Pouletbrust" or "2 Eier" or "Salz".
 * Returns null for empty lines.
 */
export function parseIngredientLine(line: string): Ingredient | null {
	const text = line.trim();
	if (!text) return null;
	const match = text.match(/^(\d+(?:[.,]\d+)?|½)\s*(.*)$/);
	if (!match) return { name: text, amount: null, unit: '', category: 'Sonstiges' };
	const amount = match[1] === '½' ? 0.5 : Number(match[1].replace(',', '.'));
	const rest = match[2].trim();
	const unit = UNITS.find((u) => rest === u || rest.startsWith(u + ' '));
	const name = unit ? rest.slice(unit.length).trim() : rest;
	return { name: name || text, amount, unit: unit ?? '', category: 'Sonstiges' };
}

/** Turns an ingredient back into an editable text line, e.g. "150 g Pouletbrust" (inverse of parseIngredientLine). */
export function formatIngredientLine(ing: Ingredient): string {
	const amount = ing.amount === null ? '' : ing.amount === 0.5 ? '½' : String(ing.amount).replace('.', ',');
	return [amount, ing.unit, ing.name].filter(Boolean).join(' ');
}

/** Stable key of a shopping list entry, used to remember which items are checked off. */
export function shoppingKey(item: { name: string; unit: string }): string {
	return `${item.name.trim().toLowerCase()}|${item.unit}`;
}

export interface ShoppingItem {
	name: string;
	amount: number | null;
	unit: string;
	category: string;
}

/** Sums up the ingredients of all given recipes (one entry per recipe occurrence). */
export function buildShoppingList(recipes: Recipe[]): { category: string; items: ShoppingItem[] }[] {
	const map = new Map<string, ShoppingItem>();
	for (const recipe of recipes) {
		for (const ing of recipe.ingredients) {
			const key = shoppingKey(ing);
			const existing = map.get(key);
			if (existing) {
				existing.amount =
					existing.amount !== null && ing.amount !== null ? existing.amount + ing.amount : existing.amount;
			} else {
				map.set(key, { ...ing });
			}
		}
	}
	const items = [...map.values()].sort((a, b) => a.name.localeCompare(b.name, 'de'));
	return INGREDIENT_CATEGORIES.map((category) => ({
		category,
		items: items.filter((i) => i.category === category)
	})).filter((group) => group.items.length > 0);
}
