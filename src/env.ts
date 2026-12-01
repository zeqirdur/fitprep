import { defineEnvVars } from '@sveltejs/kit/env';

// Environment variables (server-only). Values come from .env (local) or the Netlify settings.
export const variables = defineEnvVars({
	MONGODB_URI: {
		description: 'Connection string for MongoDB Atlas (contains the password – never commit!)',
		// Optional: without it, development uses an in-memory store.
		schema: (value) => (value && value.trim() !== '' ? value.trim() : undefined)
	},
	MONGODB_DB: {
		description: 'Database name',
		schema: (value) => value || 'fitprep'
	}
});
