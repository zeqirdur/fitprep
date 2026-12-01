import { redirect } from '@sveltejs/kit';
import { db } from '#lib/server/db.ts';
import { requireProfile, saveProfileWithPlan } from '#lib/server/profile.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, url }) => {
	const p = await requireProfile(locals.uid);
	const { plan: _plan, ...profile } = p;
	return { profile, regenerated: url.searchParams.has('neu') };
};

export const actions: Actions = {
	/** Creates a new weekly plan with the current answers (meals marked as eaten are reset). */
	neuerPlan: async ({ locals }) => {
		const p = await requireProfile(locals.uid);
		const { _id, targets: _t, plan: _p, createdAt: _c, updatedAt: _u, ...input } = p;
		await saveProfileWithPlan(_id, input);
		redirect(303, '/profil?neu=1');
	},
	/** Deletes profile, plan and own recipes of this browser. */
	loeschen: async ({ locals }) => {
		const store = db();
		await store.deleteRecipesOf(locals.uid);
		await store.deleteProfile(locals.uid);
		redirect(303, '/willkommen');
	}
};
