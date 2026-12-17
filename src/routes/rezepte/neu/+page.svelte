<script lang="ts">
	import PageHeader from '#lib/components/PageHeader.svelte';
	import RecipeForm from '#lib/components/RecipeForm.svelte';

	let { form } = $props();
</script>

<svelte:head><title>Neues Rezept – FitPrep</title></svelte:head>

<PageHeader title="Neues Rezept" backHref="/rezepte" backLabel="Meine Rezepte" />

<RecipeForm values={form?.values} errors={form?.errors} cancelHref="/rezepte" />
