import { redirect } from '@sveltejs/kit';
import { db } from '#lib/server/db.ts';
import type { PageServerLoad } from './$types';

// Entry point: new visitors see the welcome page, returning visitors their plan.
export const load: PageServerLoad = async ({ locals }) => {
	const profile = await db().getProfile(locals.uid);
	redirect(303, profile ? '/plan' : '/willkommen');
};
