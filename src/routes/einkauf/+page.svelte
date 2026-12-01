<script lang="ts">
	import PageHeader from '#lib/components/PageHeader.svelte';
	import Alert from '#lib/components/Alert.svelte';
	import { formatAmount } from '#lib/format.ts';

	let { data } = $props();
	const count = $derived(data.groups.reduce((s, g) => s + g.items.length, 0));
</script>

<svelte:head><title>Einkaufsliste – FitPrep</title></svelte:head>

<PageHeader title="Einkaufsliste" kicker="Für die ganze Woche · aus deinem Plan" />
<p class="small">{count} Artikel</p>

<Alert type="info">Zwischenstand: Artikel abhaken folgt bis zur Schlussabgabe.</Alert>

{#each data.groups as group (group.category)}
	<h2 class="small cat">{group.category}</h2>
	<ul class="stack">
		{#each group.items as item (item.name + item.unit)}
			<li class="card item">
				<span>{item.name}</span>
				<span class="small">{formatAmount(item.amount, item.unit)}</span>
			</li>
		{/each}
	</ul>
{/each}

<style>
	.cat {
		margin: 18px 0 8px;
	}
	ul {
		list-style: none;
		padding: 0;
		margin: 0;
	}
	.item {
		display: flex;
		justify-content: space-between;
		gap: 12px;
		padding: 12px 16px;
	}
</style>
