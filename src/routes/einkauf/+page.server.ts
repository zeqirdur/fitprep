import { fail } from '@sveltejs/kit';
import { db } from '#lib/server/db.ts';
import { requireProfile, shoppingListFor } from '#lib/server/profile.ts';
import { shoppingKey } from '#lib/ingredients.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	const profile = await requireProfile(locals.uid);
	const groups = await shoppingListFor(profile);
	const checked = new Set(profile.shoppingChecked ?? []);
	return {
		groups: groups.map((g) => ({
			category: g.category,
			items: g.items.map((item) => {
				const key = shoppingKey(item);
				return { ...item, key, checked: checked.has(key) };
			})
		}))
	};
};

export const actions: Actions = {
	/**
	 * Sets one item to bought / not bought. The desired state is sent (not "toggle"),
	 * and the database update is atomic, so quick consecutive clicks cannot overwrite each other.
	 */
	toggle: async ({ request, locals }) => {
		const form = await request.formData();
		const key = String(form.get('key') ?? '');
		const checked = form.get('checked') === 'true';
		const profile = await requireProfile(locals.uid);
		const valid = (await shoppingListFor(profile)).some((g) => g.items.some((i) => shoppingKey(i) === key));
		if (!valid) return fail(400, { message: 'Dieser Artikel ist nicht (mehr) auf der Liste.' });
		await db().setShoppingChecked(locals.uid, key, checked);
		return { toggled: true };
	},
	/** Unchecks all items (e.g. for the next shopping trip). */
	zuruecksetzen: async ({ locals }) => {
		const profile = await requireProfile(locals.uid);
		profile.shoppingChecked = [];
		profile.updatedAt = new Date();
		await db().saveProfile(profile);
		return { reset: true };
	}
};
