// Shared domain types for FitPrep.

export type MealType = 'fruehstueck' | 'mittag' | 'snack' | 'abend';
export type Cuisine = 'asiatisch' | 'italienisch' | 'mediterran' | 'schweizerisch' | 'international';
export type Difficulty = 'einfach' | 'mittel' | 'anspruchsvoll';
export type Allergen = 'laktose' | 'gluten' | 'nuesse';
export type Goal = 'abnehmen' | 'halten' | 'aufbauen';
export type Sex = 'm' | 'w' | 'd';
export type Experience = 'einsteiger' | 'erfahren' | 'profi';
export type CookingStyle = 'mealprep' | 'frisch' | 'vorrat';
export type Sport = 'kraft' | 'ausdauer' | 'kampfsport' | 'teamsport' | 'andere';

export interface Ingredient {
	name: string;
	amount: number | null;
	unit: string;
	category: string;
}

export interface Recipe {
	_id: string;
	name: string;
	mealType: MealType;
	cuisine: Cuisine;
	durationMin: number;
	difficulty: Difficulty;
	kcal: number;
	protein: number;
	carbs: number;
	fat: number;
	vegetarian: boolean;
	allergens: Allergen[];
	ingredients: Ingredient[];
	steps: string[];
	/** null = built-in recipe, otherwise the uid of the user who created it */
	ownerId: string | null;
	createdAt?: Date;
}

/** Answers from the questionnaire. */
export interface ProfileInput {
	goal: Goal;
	sex: Sex;
	age: number;
	heightCm: number;
	weightKg: number;
	sport: Sport;
	/** 0 = Monday … 6 = Sunday */
	trainingDays: number[];
	experience: Experience;
	vegetarian: boolean;
	allergies: Allergen[];
	cuisines: Cuisine[];
	cookingStyle: CookingStyle;
}

export interface PlannedMeal {
	mealType: MealType;
	recipeId: string;
	done: boolean;
}

export interface PlanDay {
	day: number;
	training: boolean;
	targetKcal: number;
	meals: PlannedMeal[];
}

export interface Targets {
	restDay: number;
	trainingDay: number;
}

export interface Profile extends ProfileInput {
	_id: string;
	targets: Targets;
	plan: PlanDay[];
	/** Keys (see shoppingKey) of shopping list items already bought; reset with every new plan. */
	shoppingChecked?: string[];
	createdAt: Date;
	updatedAt: Date;
}
