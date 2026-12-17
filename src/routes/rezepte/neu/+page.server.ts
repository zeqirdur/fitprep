import { fail, redirect } from '@sveltejs/kit';
import { db } from '#lib/server/db.ts';
import { formValues, parseRecipeForm } from '#lib/validation.ts';
import type { Recipe } from '#lib/types.ts';
import type { Actions } from './$types';

export const actions: Actions = {
	default: async ({ request, locals }) => {
		const form = await request.formData();
		const { data, errors } = parseRecipeForm(form);
		if (!data) return fail(400, { errors, values: formValues(form) });
		const recipe: Recipe = {
			...data,
			_id: crypto.randomUUID(),
			allergens: [],
			ownerId: locals.uid,
			createdAt: new Date()
		};
		await db().insertRecipe(recipe);
		redirect(303, `/rezepte/${recipe._id}?neu=1`);
	}
};
