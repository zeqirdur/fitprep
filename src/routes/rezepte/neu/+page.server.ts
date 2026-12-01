import { fail, redirect } from '@sveltejs/kit';
import { db } from '#lib/server/db.ts';
import { parseRecipeForm } from '#lib/validation.ts';
import type { Recipe } from '#lib/types.ts';
import type { Actions } from './$types';

export const actions: Actions = {
	default: async ({ request, locals }) => {
		const form = await request.formData();
		const { data, errors } = parseRecipeForm(form);
		if (!data) {
			// Send the entered values back so nothing has to be typed again.
			const values = Object.fromEntries(
				[...form.entries()].filter(([, v]) => typeof v === 'string') as [string, string][]
			);
			return fail(400, { errors, values });
		}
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
