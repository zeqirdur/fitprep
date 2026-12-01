// Server helpers around the user profile and plan.
import { redirect } from '@sveltejs/kit';
import { db } from '#lib/server/db.ts';
import { generatePlan } from '#lib/plan.ts';
import type { Profile, ProfileInput } from '#lib/types.ts';

/** Loads the profile or redirects to the welcome page if none exists yet. */
export async function requireProfile(uid: string): Promise<Profile> {
	const profile = await db().getProfile(uid);
	if (!profile) redirect(303, '/willkommen');
	return profile;
}

/** Creates or updates the profile and generates a fresh weekly plan. */
export async function saveProfileWithPlan(uid: string, input: ProfileInput): Promise<Profile> {
	const store = db();
	const existing = await store.getProfile(uid);
	const recipes = await store.listRecipes(uid);
	const { targets, plan } = generatePlan(input, recipes);
	const now = new Date();
	const profile: Profile = {
		...input,
		_id: uid,
		targets,
		plan,
		createdAt: existing?.createdAt ?? now,
		updatedAt: now
	};
	await store.saveProfile(profile);
	return profile;
}
