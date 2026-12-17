<script lang="ts">
	import { enhance } from '$app/forms';
	import Icon from '#lib/components/Icon.svelte';
	import Alert from '#lib/components/Alert.svelte';
	import { cuisineLabel, difficultyLabel, mealLabel } from '#lib/labels.ts';
	import { formatAmount } from '#lib/format.ts';

	let { data, form } = $props();
	const r = $derived(data.recipe);
	const backHref = $derived(data.ctx ? `/plan?tag=${data.ctx.day}` : '/rezepte');

	function confirmDelete(event: SubmitEvent) {
		if (!confirm(`«${r.name}» wirklich löschen? Das kann nicht rückgängig gemacht werden.`)) event.preventDefault();
	}
</script>

<svelte:head><title>{r.name} – FitPrep</title></svelte:head>

<div class="hero">
	<a class="back" href={backHref} aria-label="Zurück"><Icon name="chevron-left" /></a>
	<span class="initial" aria-hidden="true">{r.name.charAt(0)}</span>
</div>

<article class="recipe">
	{#if data.isNew}<Alert>Rezept gespeichert ✓</Alert>{/if}
	{#if data.saved}<Alert>Änderungen gespeichert ✓</Alert>{/if}
	{#if form?.message}<Alert type="error">{form.message}</Alert>{/if}

	<p class="small">{mealLabel[r.mealType]} · {cuisineLabel[r.cuisine]}{data.own ? ' · Eigenes Rezept' : ''}</p>
	<h1 class="title">{r.name}</h1>

	<div class="row chips">
		<span class="pill">{r.durationMin} min</span>
		<span class="pill green">{difficultyLabel[r.difficulty]}</span>
		<span class="pill">{r.kcal} kcal</span>
		{#if r.vegetarian}<span class="pill">Vegetarisch</span>{/if}
	</div>
	<p class="small">Protein {r.protein} g · Kohlenhydrate {r.carbs} g · Fett {r.fat} g</p>

	<h2 class="section-title">Zutaten (1 Portion)</h2>
	<ul class="ingredients">
		{#each r.ingredients as ing, i (i)}
			<li><span class="amount">{formatAmount(ing.amount, ing.unit)}</span> {ing.name}</li>
		{/each}
	</ul>

	<h2 class="section-title">Zubereitung</h2>
	<ol class="steps">
		{#each r.steps as s, i (i)}<li>{s}</li>{/each}
	</ol>
</article>

<div class="bottom">
	{#if data.ctx}
		{#if data.done}
			<Alert>Diese Mahlzeit ist bereits als gegessen markiert ✓</Alert>
			<a class="btn btn-secondary" href={backHref}>Zurück zum Plan</a>
		{:else}
			<form method="POST" action={`?/gekocht&tag=${data.ctx.day}&m=${data.ctx.index}`} use:enhance>
				<button class="btn btn-primary">Gekocht</button>
			</form>
		{/if}
	{:else if data.own}
		<div class="stack own-actions">
			<a class="btn btn-primary" href={`/rezepte/${r._id}/bearbeiten`}>Rezept bearbeiten</a>
			<form method="POST" action="?/loeschen" onsubmit={confirmDelete} use:enhance>
				<button class="btn btn-danger">Rezept löschen</button>
			</form>
		</div>
	{/if}
</div>

<style>
	.hero {
		position: relative;
		height: 180px;
		margin: 0 calc(-1 * var(--space-page));
		background: var(--color-primary-light);
		display: grid;
		place-items: center;
	}
	.initial {
		font-size: 64px;
		font-weight: 700;
		color: var(--color-primary);
		opacity: 0.35;
	}
	.back {
		position: absolute;
		top: 12px;
		left: 10px;
		width: 44px;
		height: 44px;
		display: grid;
		place-items: center;
		color: var(--color-text);
	}
	.recipe {
		padding-top: 20px;
		display: flex;
		flex-direction: column;
		gap: 8px;
	}
	.chips {
		margin: 6px 0;
	}
	.pill {
		padding: 8px 14px;
		border-radius: 999px;
		border: 1.5px solid var(--color-border);
		background: var(--color-white);
		font-size: var(--fs-small);
	}
	.pill.green {
		background: var(--color-primary-light);
		border-color: var(--color-primary);
		color: var(--color-primary-dark);
	}
	.ingredients {
		list-style: none;
		padding: 0;
		margin: 0;
		display: flex;
		flex-direction: column;
		gap: 4px;
	}
	.amount {
		display: inline-block;
		min-width: 70px;
		color: var(--color-text-muted);
	}
	.steps {
		margin: 0;
		padding-left: 20px;
		display: flex;
		flex-direction: column;
		gap: 6px;
		line-height: 1.45;
	}
	.own-actions {
		gap: 10px;
	}
	.bottom {
		margin-top: auto;
		padding-top: 24px;
	}
</style>
