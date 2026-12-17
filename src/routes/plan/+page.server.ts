import { fail } from '@sveltejs/kit';
import { db } from '#lib/server/db.ts';
import { requireProfile, shoppingListFor } from '#lib/server/profile.ts';
import { shoppingKey } from '#lib/ingredients.ts';
import { weekdayIndex } from '#lib/plan.ts';
import type { Recipe } from '#lib/types.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, url }) => {
	const profile = await requireProfile(locals.uid);
	const today = weekdayIndex(new Date());
	const param = Number(url.searchParams.get('tag'));
	const selected = url.searchParams.has('tag') && param >= 0 && param <= 6 ? param : today;

	const day = profile.plan[selected];
	const store = db();
	const recipes = (await Promise.all(day.meals.map((m) => store.getRecipe(m.recipeId)))).filter(
		(r): r is Recipe => r !== null
	);
	const byId = Object.fromEntries(recipes.map((r) => [r._id, r]));

	const shoppingKeys = (await shoppingListFor(profile)).flatMap((g) => g.items.map(shoppingKey));
	const checked = new Set(profile.shoppingChecked ?? []);

	return {
		today,
		selected,
		cookingStyle: profile.cookingStyle,
		days: profile.plan.map((d) => ({ day: d.day, training: d.training })),
		day,
		recipes: byId,
		shopping: { total: shoppingKeys.length, open: shoppingKeys.filter((k) => !checked.has(k)).length }
	};
};

export const actions: Actions = {
	/** Marks a meal as eaten / not eaten. */
	toggle: async ({ request, locals }) => {
		const form = await request.formData();
		const day = Number(form.get('day'));
		const index = Number(form.get('index'));
		const profile = await requireProfile(locals.uid);
		const meal = profile.plan[day]?.meals[index];
		if (!meal) return fail(400, { message: 'Mahlzeit nicht gefunden.' });
		meal.done = !meal.done;
		profile.updatedAt = new Date();
		await db().saveProfile(profile);
		return { toggled: true };
	}
};

