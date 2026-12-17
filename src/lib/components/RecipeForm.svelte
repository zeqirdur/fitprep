<script lang="ts">
	// Shared form for creating and editing a recipe (fields and validation messages from parseRecipeForm).
	import { enhance } from '$app/forms';
	import Chip from './Chip.svelte';
	import Alert from './Alert.svelte';
	import { cuisineLabel, difficultyLabel, mealLabel } from '#lib/labels.ts';

	let {
		values = {},
		errors = {},
		cancelHref,
		submitLabel = 'Speichern'
	}: {
		values?: Record<string, string>;
		errors?: Record<string, string>;
		cancelHref: string;
		submitLabel?: string;
	} = $props();

	const v = (key: string) => values[key] ?? '';
	const err = $derived(errors);
	const hasErrors = $derived(Object.keys(errors).length > 0);

	// svelte-ignore state_referenced_locally
	let mealType = $state(v('mealType') || 'mittag');
	// svelte-ignore state_referenced_locally
	let difficulty = $state(v('difficulty') || 'einfach');
	// svelte-ignore state_referenced_locally
	let vegetarian = $state(v('vegetarian') === 'on');
	let saving = $state(false);
</script>

<form
	method="POST"
	novalidate
	use:enhance={() => {
		saving = true;
		return async ({ update }) => {
			await update({ reset: false });
			saving = false;
		};
	}}
>
	{#if hasErrors}<Alert type="error">Bitte prüfe die markierten Felder.</Alert>{/if}

	<div class="field">
		<label for="name">Name</label>
		<input id="name" class="input" name="name" value={v('name')} placeholder="z. B. Protein-Pancakes" aria-invalid={!!err.name} />
		{#if err.name}<p class="error-text">{err.name}</p>{/if}
	</div>

	<div class="field">
		<fieldset>
			<legend>Mahlzeit</legend>
			<div class="row">
				{#each Object.entries(mealLabel) as [value, label] (value)}
					<Chip type="radio" name="mealType" {value} {label} bind:group={mealType} />
				{/each}
			</div>
		</fieldset>
		{#if err.mealType}<p class="error-text">{err.mealType}</p>{/if}
	</div>

	<div class="two">
		<div class="field">
			<label for="durationMin">Dauer (Min.)</label>
			<input id="durationMin" class="input" name="durationMin" inputmode="numeric" value={v('durationMin')} placeholder="15" aria-invalid={!!err.durationMin} />
			{#if err.durationMin}<p class="error-text">{err.durationMin}</p>{/if}
		</div>
		<div class="field">
			<label for="cuisine">Küche</label>
			<select id="cuisine" class="input" name="cuisine" aria-invalid={!!err.cuisine}>
				{#each Object.entries(cuisineLabel) as [value, label] (value)}
					<option {value} selected={(v('cuisine') || 'international') === value}>{label}</option>
				{/each}
			</select>
			{#if err.cuisine}<p class="error-text">{err.cuisine}</p>{/if}
		</div>
	</div>

	<div class="field">
		<fieldset>
			<legend>Schwierigkeit</legend>
			<div class="row">
				{#each Object.entries(difficultyLabel) as [value, label] (value)}
					<Chip type="radio" name="difficulty" {value} {label} bind:group={difficulty} />
				{/each}
			</div>
		</fieldset>
		{#if err.difficulty}<p class="error-text">{err.difficulty}</p>{/if}
	</div>

	<div class="field">
		<fieldset>
			<legend>Nährwerte pro Portion</legend>
			<div class="four">
				<label>kcal<input class="input" name="kcal" inputmode="numeric" value={v('kcal')} aria-invalid={!!err.kcal} /></label>
				<label>Protein (g)<input class="input" name="protein" inputmode="numeric" value={v('protein')} aria-invalid={!!err.macros} /></label>
				<label>Kohlenh. (g)<input class="input" name="carbs" inputmode="numeric" value={v('carbs')} aria-invalid={!!err.macros} /></label>
				<label>Fett (g)<input class="input" name="fat" inputmode="numeric" value={v('fat')} aria-invalid={!!err.macros} /></label>
			</div>
		</fieldset>
		{#if err.kcal}<p class="error-text">{err.kcal}</p>{/if}
		{#if err.macros}<p class="error-text">{err.macros}</p>{/if}
	</div>

	<div class="field">
		<div class="row"><Chip name="vegetarian" value="on" label="Vegetarisch" bind:checked={vegetarian} /></div>
	</div>

	<div class="field">
		<label for="ingredients">Zutaten (eine pro Zeile)</label>
		<textarea id="ingredients" class="input" name="ingredients" placeholder={'2 Eier\n40 g Haferflocken\n1 Banane'} aria-invalid={!!err.ingredients}>{v('ingredients')}</textarea>
		{#if err.ingredients}<p class="error-text">{err.ingredients}</p>{:else}<p class="hint">Format: Menge Einheit Zutat, z. B. «150 g Pouletbrust»</p>{/if}
	</div>

	<div class="field">
		<label for="steps">Zubereitung (ein Schritt pro Zeile)</label>
		<textarea id="steps" class="input" name="steps" placeholder={'Alles mixen.\nIn der Pfanne backen.'} aria-invalid={!!err.steps}>{v('steps')}</textarea>
		{#if err.steps}<p class="error-text">{err.steps}</p>{/if}
	</div>

	<div class="stack actions">
		<button class="btn btn-primary" disabled={saving}>{saving ? 'Wird gespeichert …' : submitLabel}</button>
		<a class="btn btn-secondary" href={cancelHref}>Abbrechen</a>
	</div>
</form>

<style>
	form {
		padding-top: 12px;
	}
	.two {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 12px;
	}
	.four {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		gap: 10px;
	}
	.four label {
		display: flex;
		flex-direction: column;
		gap: 4px;
		font-size: var(--fs-small);
		color: var(--color-text-muted);
	}
	.actions {
		gap: 10px;
		margin-top: 8px;
	}
</style>
