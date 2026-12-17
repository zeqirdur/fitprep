<script lang="ts">
	import { enhance } from '$app/forms';
	import PageHeader from '#lib/components/PageHeader.svelte';
	import ProgressBar from '#lib/components/ProgressBar.svelte';
	import Alert from '#lib/components/Alert.svelte';
	import Icon from '#lib/components/Icon.svelte';
	import { formatAmount } from '#lib/format.ts';

	let { data, form } = $props();

	// Local state: a click changes the checkbox immediately. The page is not reloaded after each click,
	// so quick consecutive clicks stay smooth. Only on an error the server state is loaded again.
	let local = $state<Record<string, boolean>>({});
	const isChecked = (item: { key: string; checked: boolean }) => local[item.key] ?? item.checked;

	const items = $derived(data.groups.flatMap((g) => g.items));
	const total = $derived(items.length);
	const done = $derived(items.filter(isChecked).length);
</script>

<svelte:head><title>Einkaufsliste – FitPrep</title></svelte:head>

<PageHeader title="Einkaufsliste" kicker="Für die ganze Woche · aus deinem Plan" />

{#if form?.message}<Alert type="error">{form.message}</Alert>{/if}

{#if total === 0}
	<div class="card empty">
		<p><strong>Keine Zutaten</strong></p>
		<p class="small">In deinem Plan sind keine Rezepte. Erstelle im Profil einen neuen Wochenplan.</p>
	</div>
{:else}
	<div class="card stack progress">
		<div class="line">
			<strong>{done === total ? 'Alles eingekauft ✓' : 'Eingekauft'}</strong>
			<span class="small">{done} von {total} Artikeln</span>
		</div>
		<ProgressBar value={done} max={total} label="Artikel eingekauft" />
	</div>

	{#each data.groups as group (group.category)}
		<h2 class="small cat">{group.category}</h2>
		<ul class="stack">
			{#each group.items as item (item.key)}
				{@const checked = isChecked(item)}
				<li>
					<form
						method="POST"
						action="?/toggle"
						use:enhance={() => {
							local[item.key] = !checked;
							return async ({ result, update }) => {
								if (result.type !== 'success') {
									delete local[item.key];
									await update();
								}
							};
						}}
					>
						<input type="hidden" name="key" value={item.key} />
						<input type="hidden" name="checked" value={String(!checked)} />
						<button
							class="card item"
							class:checked
							aria-pressed={checked}
							aria-label={`${item.name} ${formatAmount(item.amount, item.unit)}`}
						>
							<span class="box" aria-hidden="true">{#if checked}<Icon name="check" size={16} />{/if}</span>
							<span class="name">{item.name}</span>
							<span class="small">{formatAmount(item.amount, item.unit)}</span>
						</button>
					</form>
				</li>
			{/each}
		</ul>
	{/each}

	{#if done > 0}
		<form
			method="POST"
			action="?/zuruecksetzen"
			class="reset"
			use:enhance={() => async ({ update }) => {
				local = {};
				await update();
			}}
		>
			<button class="btn btn-secondary">Alle Häkchen entfernen</button>
		</form>
	{/if}
	<p class="small hint">Die Mengen gelten für alle Mahlzeiten der Woche. Bei einem neuen Wochenplan beginnt die Liste von vorne.</p>
{/if}

<style>
	.progress {
		gap: 10px;
		margin: 12px 0 4px;
	}
	.line {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		gap: 8px;
	}
	.cat {
		margin: 18px 0 8px;
	}
	ul {
		list-style: none;
		padding: 0;
		margin: 0;
	}
	.item {
		width: 100%;
		display: flex;
		align-items: center;
		gap: 12px;
		padding: 12px 16px;
		font: inherit;
		color: inherit;
		text-align: left;
		cursor: pointer;
	}
	.name {
		flex: 1;
	}
	.box {
		width: 24px;
		height: 24px;
		flex: none;
		display: grid;
		place-items: center;
		border-radius: 7px;
		border: 2px solid var(--color-text-muted);
		background: var(--color-white);
		color: var(--color-white);
	}
	.checked .box {
		background: var(--color-primary);
		border-color: var(--color-primary);
	}
	.checked .name {
		color: var(--color-text-muted);
		text-decoration: line-through;
	}
	.reset {
		margin-top: 20px;
	}
	.hint {
		margin-top: 12px;
	}
	.empty {
		text-align: center;
		display: flex;
		flex-direction: column;
		gap: 4px;
		padding: 24px 16px;
		margin-top: 12px;
	}
</style>
