<script lang="ts">
	import { enhance } from '$app/forms';
	import PageHeader from '#lib/components/PageHeader.svelte';
	import Alert from '#lib/components/Alert.svelte';
	import {
		DAY_SHORT,
		allergenLabel,
		cookingStyleLabel,
		cuisineLabel,
		experienceLabel,
		goalLabel,
		sexLabel,
		sportLabel
	} from '#lib/labels.ts';
	import { formatKcal } from '#lib/format.ts';

	let { data } = $props();
	const p = $derived(data.profile);

	const rows = $derived([
		['Ziel', goalLabel[p.goal]],
		['Körperdaten', `${sexLabel[p.sex]} · ${p.age} Jahre · ${p.heightCm} cm · ${p.weightKg} kg`],
		['Sport', sportLabel[p.sport]],
		['Trainingstage', p.trainingDays.map((d) => DAY_SHORT[d]).join(', ')],
		['Kocherfahrung', experienceLabel[p.experience]],
		['Ernährung', p.vegetarian ? 'Vegetarisch' : 'Alles'],
		['Unverträglichkeiten', p.allergies.map((a) => allergenLabel[a]).join(', ') || 'Keine'],
		['Lieblingsküchen', p.cuisines.map((c) => cuisineLabel[c]).join(', ') || 'Keine Angabe'],
		['Kochstil', cookingStyleLabel[p.cookingStyle]],
		['Kalorienziel', `${formatKcal(p.targets.restDay)} / Trainingstag ${formatKcal(p.targets.trainingDay)}`]
	]);

	function confirmDelete(event: SubmitEvent) {
		if (!confirm('Wirklich alle Daten löschen? Profil, Plan und eigene Rezepte werden entfernt.')) event.preventDefault();
	}
</script>

<svelte:head><title>Profil – FitPrep</title></svelte:head>

<PageHeader title="Profil" kicker="Deine Angaben" backHref="/plan" backLabel="Mein Plan" />

{#if data.regenerated}<Alert>Neuer Wochenplan erstellt ✓</Alert>{/if}

<dl class="card list">
	{#each rows as [label, value] (label)}
		<div class="item"><dt class="small">{label}</dt><dd>{value}</dd></div>
	{/each}
</dl>

<div class="stack actions">
	<a class="btn btn-primary" href="/fragebogen">Angaben ändern</a>
	<form method="POST" action="?/neuerPlan" use:enhance>
		<button class="btn btn-secondary">Neuen Wochenplan erstellen</button>
	</form>
	<form method="POST" action="?/loeschen" onsubmit={confirmDelete} use:enhance>
		<button class="btn btn-danger">Alle Daten löschen</button>
	</form>
	<p class="small">Deine Daten sind diesem Browser zugeordnet. Eine Anmeldung ist nicht nötig.</p>
</div>

<style>
	.list {
		margin: 12px 0 20px;
		padding: 4px 16px;
	}
	.item {
		padding: 10px 0;
		border-bottom: 1px solid var(--color-border);
	}
	.item:last-child {
		border-bottom: 0;
	}
	dd {
		margin: 2px 0 0;
	}
	.actions {
		gap: 10px;
	}
</style>
