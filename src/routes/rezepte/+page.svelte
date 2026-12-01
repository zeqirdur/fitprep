<script lang="ts">
	import PageHeader from '#lib/components/PageHeader.svelte';
	import ListCard from '#lib/components/ListCard.svelte';
	import Alert from '#lib/components/Alert.svelte';
	import { mealLabel } from '#lib/labels.ts';

	let { data } = $props();
</script>

<svelte:head><title>Meine Rezepte – FitPrep</title></svelte:head>

<PageHeader title="Meine Rezepte" kicker={`${data.total} Rezepte`} />

{#if data.deleted}<Alert>Rezept gelöscht.</Alert>{/if}

<div class="row filters" role="tablist" aria-label="Rezepte filtern">
	<a class="filter" class:active={data.filter === 'alle'} href="/rezepte" role="tab" aria-selected={data.filter === 'alle'}>Alle</a>
	<a class="filter" class:active={data.filter === 'eigene'} href="/rezepte?filter=eigene" role="tab" aria-selected={data.filter === 'eigene'}>Eigene</a>
</div>

<a class="btn btn-secondary add" href="/rezepte/neu">+ Eigenes Rezept</a>

<div class="stack">
	{#each data.recipes as r (r._id)}
		<ListCard href={`/rezepte/${r._id}`} kicker={`${r.own ? 'Eigenes' : mealLabel[r.mealType]} · ${r.durationMin} Min.`} title={r.name} />
	{:else}
		<div class="card empty">
			<p><strong>Noch keine eigenen Rezepte</strong></p>
			<p class="small">Erfasse dein erstes Lieblingsrezept – es wird nur für dich gespeichert.</p>
		</div>
	{/each}
</div>

<style>
	.filters {
		margin: 12px 0;
	}
	.filter {
		display: inline-flex;
		align-items: center;
		min-height: 40px;
		padding: 0 16px;
		border-radius: 999px;
		border: 1.5px solid var(--color-border);
		background: var(--color-white);
		color: var(--color-text);
		text-decoration: none;
	}
	.filter.active {
		background: var(--color-primary-light);
		border-color: var(--color-primary);
		color: var(--color-primary-dark);
	}
	.add {
		margin-bottom: 14px;
	}
	.empty {
		text-align: center;
		display: flex;
		flex-direction: column;
		gap: 4px;
		padding: 24px 16px;
	}
</style>
