import { error, fail, redirect } from '@sveltejs/kit';
import { db } from '#lib/server/db.ts';
import { formValues, parseRecipeForm, recipeToFormValues } from '#lib/validation.ts';
import type { Recipe } from '#lib/types.ts';
import type { Actions, PageServerLoad } from './$types';

/** Only own recipes can be edited; built-in recipes and recipes of others are "not found". */
async function ownRecipe(id: string, uid: string): Promise<Recipe> {
	const recipe = await db().getRecipe(id);
	if (!recipe || recipe.ownerId !== uid) error(404, 'Rezept nicht gefunden');
	return recipe;
}

export const load: PageServerLoad = async ({ params, locals }) => {
	const recipe = await ownRecipe(params.id, locals.uid);
	return { id: recipe._id, name: recipe.name, values: recipeToFormValues(recipe) };
};

export const actions: Actions = {
	default: async ({ request, params, locals }) => {
		const existing = await ownRecipe(params.id, locals.uid);
		const form = await request.formData();
		const { data, errors } = parseRecipeForm(form);
		if (!data) return fail(400, { errors, values: formValues(form) });
		// Keep id, owner, allergens and creation date – the plan refers to the recipe by its id.
		const updated: Recipe = { ...existing, ...data };
		const ok = await db().updateRecipe(updated, locals.uid);
		if (!ok) error(404, 'Rezept nicht gefunden');
		redirect(303, `/rezepte/${existing._id}?gespeichert=1`);
	}
};
