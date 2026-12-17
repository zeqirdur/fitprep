<script lang="ts">
	import PageHeader from '#lib/components/PageHeader.svelte';
	import RecipeForm from '#lib/components/RecipeForm.svelte';

	let { data, form } = $props();
</script>

<svelte:head><title>Rezept bearbeiten – FitPrep</title></svelte:head>

<PageHeader title="Rezept bearbeiten" kicker={data.name} backHref={`/rezepte/${data.id}`} backLabel="Zurück zum Rezept" />

<RecipeForm values={form?.values ?? data.values} errors={form?.errors} cancelHref={`/rezepte/${data.id}`} submitLabel="Änderungen speichern" />
