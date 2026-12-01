import { fail, redirect } from '@sveltejs/kit';
import { db } from '#lib/server/db.ts';
import { saveProfileWithPlan } from '#lib/server/profile.ts';
import { parseProfileForm, PROFILE_FIELD_STEP } from '#lib/validation.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	const profile = await db().getProfile(locals.uid);
	// Existing answers are pre-filled when the questionnaire is opened from the profile page.
	return {
		existing: profile
			? {
					goal: profile.goal, sex: profile.sex, age: profile.age, heightCm: profile.heightCm,
					weightKg: profile.weightKg, sport: profile.sport, trainingDays: profile.trainingDays,
					experience: profile.experience, vegetarian: profile.vegetarian, allergies: profile.allergies,
					cuisines: profile.cuisines, cookingStyle: profile.cookingStyle
				}
			: null
	};
};

export const actions: Actions = {
	default: async ({ request, locals }) => {
		const { data, errors } = parseProfileForm(await request.formData());
		if (!data) {
			const firstStep = Math.min(...Object.keys(errors).map((f) => PROFILE_FIELD_STEP[f] ?? 1));
			return fail(400, { errors, step: firstStep });
		}
		await saveProfileWithPlan(locals.uid, data);
		redirect(303, '/plan/bereit');
	}
};
