import { error, fail, redirect } from '@sveltejs/kit';
import { db } from '#lib/server/db.ts';
import type { Actions, PageServerLoad } from './$types';

/** Reads the optional plan context (?tag=<day>&m=<meal index>) when the recipe is opened from the plan. */
function planContext(url: URL) {
	if (!url.searchParams.has('tag') || !url.searchParams.has('m')) return null;
	const day = Number(url.searchParams.get('tag'));
	const index = Number(url.searchParams.get('m'));
	return day >= 0 && day <= 6 && index >= 0 && index <= 3 ? { day, index } : null;
}

export const load: PageServerLoad = async ({ params, locals, url }) => {
	const store = db();
	const recipe = await store.getRecipe(params.id);
	if (!recipe || (recipe.ownerId !== null && recipe.ownerId !== locals.uid)) {
		error(404, 'Rezept nicht gefunden');
	}
	const ctx = planContext(url);
	let done = false;
	if (ctx) {
		const profile = await store.getProfile(locals.uid);
		done = profile?.plan[ctx.day]?.meals[ctx.index]?.done ?? false;
	}
	return {
		recipe,
		own: recipe.ownerId === locals.uid,
		ctx,
		done,
		isNew: url.searchParams.has('neu'),
		saved: url.searchParams.has('gespeichert')
	};
};

export const actions: Actions = {
	/** "Gekocht": marks the planned meal as eaten and returns to the plan. */
	gekocht: async ({ locals, url, params }) => {
		const ctx = planContext(url);
		const store = db();
		const profile = await store.getProfile(locals.uid);
		const meal = ctx ? profile?.plan[ctx.day]?.meals[ctx.index] : undefined;
		if (!profile || !ctx || !meal || meal.recipeId !== params.id) {
			return fail(400, { message: 'Diese Mahlzeit ist nicht (mehr) im Plan.' });
		}
		meal.done = true;
		profile.updatedAt = new Date();
		await store.saveProfile(profile);
		redirect(303, `/plan?tag=${ctx.day}`);
	},
	/** Deletes an own recipe. */
	loeschen: async ({ locals, params }) => {
		const ok = await db().deleteRecipe(params.id, locals.uid);
		if (!ok) return fail(403, { message: 'Nur eigene Rezepte können gelöscht werden.' });
		redirect(303, '/rezepte?geloescht=1');
	}
};
