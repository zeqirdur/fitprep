// Data access. Uses MongoDB (MONGODB_URI). In local development without MONGODB_URI
// an in-memory store is used so the app can be tried out without a database.
import { MongoClient, type Collection } from 'mongodb';
import { MONGODB_URI, MONGODB_DB } from '$app/env/private';
import { dev } from '$app/env';
import type { Profile, Recipe } from '#lib/types.ts';
import { SEED_RECIPES } from '#lib/data/recipes.ts';

export interface Store {
	listRecipes(uid: string): Promise<Recipe[]>;
	getRecipe(id: string): Promise<Recipe | null>;
	insertRecipe(recipe: Recipe): Promise<void>;
	/** Replaces an own recipe; returns false if it does not exist or belongs to someone else. */
	updateRecipe(recipe: Recipe, uid: string): Promise<boolean>;
	deleteRecipe(id: string, uid: string): Promise<boolean>;
	deleteRecipesOf(uid: string): Promise<void>;
	getProfile(uid: string): Promise<Profile | null>;
	saveProfile(profile: Profile): Promise<void>;
	deleteProfile(uid: string): Promise<void>;
	/** Atomically checks or unchecks one shopping list item (safe for quick consecutive clicks). */
	setShoppingChecked(uid: string, key: string, checked: boolean): Promise<void>;
}

// ---------- MongoDB ----------
class MongoStore implements Store {
	private ready: Promise<{ recipes: Collection<Recipe>; profiles: Collection<Profile> }>;

	constructor(uri: string, dbName: string) {
		const client = new MongoClient(uri);
		this.ready = client.connect().then(async (c) => {
			const db = c.db(dbName);
			const recipes = db.collection<Recipe>('recipes');
			const profiles = db.collection<Profile>('profiles');
			// Load the sample recipes once into an empty database.
			if ((await recipes.countDocuments({ ownerId: null })) === 0) {
				await recipes.insertMany(SEED_RECIPES.map((r) => ({ ...r, createdAt: new Date() })));
			}
			return { recipes, profiles };
		});
		// If the connection fails (e.g. wrong password), forget this store so the next request retries.
		this.ready.catch((err) => {
			console.error('[FitPrep] MongoDB-Verbindung fehlgeschlagen:', err?.message ?? err);
			store = undefined;
			client.close().catch(() => {});
		});
	}

	async listRecipes(uid: string) {
		const { recipes } = await this.ready;
		return recipes.find({ $or: [{ ownerId: null }, { ownerId: uid }] }).sort({ name: 1 }).toArray();
	}
	async getRecipe(id: string) {
		const { recipes } = await this.ready;
		return recipes.findOne({ _id: id });
	}
	async insertRecipe(recipe: Recipe) {
		const { recipes } = await this.ready;
		await recipes.insertOne(recipe);
	}
	async updateRecipe(recipe: Recipe, uid: string) {
		const { recipes } = await this.ready;
		const result = await recipes.replaceOne({ _id: recipe._id, ownerId: uid }, recipe);
		return result.matchedCount === 1;
	}
	async deleteRecipe(id: string, uid: string) {
		const { recipes } = await this.ready;
		const result = await recipes.deleteOne({ _id: id, ownerId: uid });
		return result.deletedCount === 1;
	}
	async deleteRecipesOf(uid: string) {
		const { recipes } = await this.ready;
		await recipes.deleteMany({ ownerId: uid });
	}
	async getProfile(uid: string) {
		const { profiles } = await this.ready;
		return profiles.findOne({ _id: uid });
	}
	async saveProfile(profile: Profile) {
		const { profiles } = await this.ready;
		await profiles.replaceOne({ _id: profile._id }, profile, { upsert: true });
	}
	async deleteProfile(uid: string) {
		const { profiles } = await this.ready;
		await profiles.deleteOne({ _id: uid });
	}
	async setShoppingChecked(uid: string, key: string, checked: boolean) {
		const { profiles } = await this.ready;
		const now = new Date();
		await profiles.updateOne(
			{ _id: uid },
			checked
				? { $addToSet: { shoppingChecked: key }, $set: { updatedAt: now } }
				: { $pull: { shoppingChecked: key }, $set: { updatedAt: now } }
		);
	}
}

// ---------- In-memory (development only) ----------
class MemoryStore implements Store {
	private recipes = new Map<string, Recipe>(SEED_RECIPES.map((r) => [r._id, structuredClone(r)]));
	private profiles = new Map<string, Profile>();

	async listRecipes(uid: string) {
		return [...this.recipes.values()]
			.filter((r) => r.ownerId === null || r.ownerId === uid)
			.sort((a, b) => a.name.localeCompare(b.name, 'de'));
	}
	async getRecipe(id: string) {
		return this.recipes.get(id) ?? null;
	}
	async insertRecipe(recipe: Recipe) {
		this.recipes.set(recipe._id, structuredClone(recipe));
	}
	async updateRecipe(recipe: Recipe, uid: string) {
		const r = this.recipes.get(recipe._id);
		if (!r || r.ownerId !== uid) return false;
		this.recipes.set(recipe._id, structuredClone(recipe));
		return true;
	}
	async deleteRecipe(id: string, uid: string) {
		const r = this.recipes.get(id);
		if (!r || r.ownerId !== uid) return false;
		return this.recipes.delete(id);
	}
	async deleteRecipesOf(uid: string) {
		for (const [id, r] of this.recipes) if (r.ownerId === uid) this.recipes.delete(id);
	}
	async getProfile(uid: string) {
		const p = this.profiles.get(uid);
		return p ? structuredClone(p) : null;
	}
	async saveProfile(profile: Profile) {
		this.profiles.set(profile._id, structuredClone(profile));
	}
	async deleteProfile(uid: string) {
		this.profiles.delete(uid);
	}
	async setShoppingChecked(uid: string, key: string, checked: boolean) {
		const p = this.profiles.get(uid);
		if (!p) return;
		const set = new Set(p.shoppingChecked ?? []);
		if (checked) set.add(key);
		else set.delete(key);
		p.shoppingChecked = [...set];
		p.updatedAt = new Date();
	}
}

let store: Store | undefined;

export function db(): Store {
	if (store) return store;
	if (MONGODB_URI) {
		store = new MongoStore(MONGODB_URI, MONGODB_DB ?? 'fitprep');
	} else if (dev) {
		console.warn('[FitPrep] MONGODB_URI fehlt – es wird ein temporärer Speicher im Arbeitsspeicher verwendet.');
		store = new MemoryStore();
	} else {
		throw new Error('MONGODB_URI ist nicht gesetzt. Bitte die Umgebungsvariable konfigurieren.');
	}
	return store;
}
