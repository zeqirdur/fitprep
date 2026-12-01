import type { Handle } from '@sveltejs/kit/hooks';

// Every browser gets an anonymous user id (cookie), so each visitor has their own
// profile and recipes without a login.
export const handle: Handle = async ({ event, resolve }) => {
	let uid = event.cookies.get('uid');
	if (!uid) {
		uid = crypto.randomUUID();
		event.cookies.set('uid', uid, {
			path: '/',
			httpOnly: true,
			sameSite: 'lax',
			maxAge: 60 * 60 * 24 * 365
		});
	}
	event.locals.uid = uid;
	return resolve(event);
};
