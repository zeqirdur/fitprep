import { requireProfile } from '#lib/server/profile.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	const p = await requireProfile(locals.uid);
	return {
		goal: p.goal,
		targets: p.targets,
		trainingDays: p.trainingDays,
		cookingStyle: p.cookingStyle,
		mealCount: p.plan.reduce((sum, d) => sum + d.meals.length, 0)
	};
};
