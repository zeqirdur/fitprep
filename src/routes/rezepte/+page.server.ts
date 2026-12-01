import { db } from '#lib/server/db.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, url }) => {
	const filter = url.searchParams.get('filter') === 'eigene' ? 'eigene' : 'alle';
	const all = await db().listRecipes(locals.uid);
	const recipes = filter === 'eigene' ? all.filter((r) => r.ownerId === locals.uid) : all;
	return {
		filter,
		total: all.length,
		deleted: url.searchParams.has('geloescht'),
		recipes: recipes.map((r) => ({
			_id: r._id,
			name: r.name,
			mealType: r.mealType,
			durationMin: r.durationMin,
			own: r.ownerId === locals.uid
		}))
	};
};
