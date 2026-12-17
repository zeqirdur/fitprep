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
	/** Checks an item off the list or puts it back. */
	toggle: async ({ request, locals }) => {
		const key = String((await request.formData()).get('key') ?? '');
		const profile = await requireProfile(locals.uid);
		const valid = new Set((await shoppingListFor(profile)).flatMap((g) => g.items.map(shoppingKey)));
		if (!valid.has(key)) return fail(400, { message: 'Dieser Artikel ist nicht (mehr) auf der Liste.' });
		// Keep only keys of the current list, so old entries do not pile up.
		const checked = new Set((profile.shoppingChecked ?? []).filter((k) => valid.has(k)));
		if (checked.has(key)) checked.delete(key);
		else checked.add(key);
		profile.shoppingChecked = [...checked];
		profile.updatedAt = new Date();
		await db().saveProfile(profile);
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
