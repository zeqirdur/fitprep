import { db } from '#lib/server/db.ts';
import { requireProfile } from '#lib/server/profile.ts';
import { buildShoppingList } from '#lib/ingredients.ts';
import type { Recipe } from '#lib/types.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	const profile = await requireProfile(locals.uid);
	const store = db();
	// One recipe per planned meal (meal prep repeats count multiple times = more portions).
	const ids = profile.plan.flatMap((d) => d.meals.map((m) => m.recipeId));
	const unique = [...new Set(ids)];
	const found = await Promise.all(unique.map((id) => store.getRecipe(id)));
	const byId = new Map(found.filter((r): r is Recipe => r !== null).map((r) => [r._id, r]));
	const recipes = ids.map((id) => byId.get(id)).filter((r): r is Recipe => r !== undefined);
	return { groups: buildShoppingList(recipes) };
};
