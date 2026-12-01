<script lang="ts">
	import { enhance } from '$app/forms';
	import Icon from './Icon.svelte';
	import { mealLabel, difficultyLabel } from '#lib/labels.ts';
	import type { MealType, Recipe } from '#lib/types.ts';

	let {
		day,
		index,
		mealType,
		recipe,
		done
	}: { day: number; index: number; mealType: MealType; recipe: Recipe; done: boolean } = $props();
</script>

<div class="card meal" class:done>
	<form method="POST" action="?/toggle" use:enhance>
		<input type="hidden" name="day" value={day} />
		<input type="hidden" name="index" value={index} />
		<button class="check" class:checked={done} aria-label={done ? `${recipe.name} als offen markieren` : `${recipe.name} als gegessen markieren`}>
			{#if done}<Icon name="check" size={16} />{/if}
		</button>
	</form>
	<a class="body" href={`/rezepte/${recipe._id}?tag=${day}&m=${index}`}>
		<span class="small">{mealLabel[mealType]}</span>
		<span class="name">{recipe.name}</span>
		<span class="small">{recipe.kcal} kcal · {recipe.durationMin} min · {difficultyLabel[recipe.difficulty].toLowerCase()}</span>
	</a>
	<Icon name="chevron-right" size={18} />
</div>

<style>
	.meal {
		display: flex;
		align-items: center;
		gap: 14px;
	}
	.check {
		width: 26px;
		height: 26px;
		display: grid;
		place-items: center;
		border-radius: 7px;
		border: 2px solid var(--color-text-muted);
		background: var(--color-white);
		color: var(--color-white);
		cursor: pointer;
		padding: 0;
	}
	.check.checked {
		background: var(--color-primary);
		border-color: var(--color-primary);
	}
	.body {
		flex: 1;
		display: flex;
		flex-direction: column;
		gap: 2px;
		color: inherit;
		text-decoration: none;
		padding: 2px 0;
	}
	.name {
		font-weight: 500;
	}
	.done .name {
		color: var(--color-text-muted);
	}
</style>
