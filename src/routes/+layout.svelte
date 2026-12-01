<script lang="ts">
	import '../app.css';
	import { page } from '$app/state';
	import BottomNav from '#lib/components/BottomNav.svelte';

	let { children } = $props();

	// Main sections show the bottom navigation; flows (questionnaire, forms, detail) do not.
	const NAV_ROUTES = ['/plan', '/rezepte', '/einkauf', '/zuhause', '/fortschritt', '/profil'];
	const showNav = $derived(NAV_ROUTES.includes(page.route.id ?? ''));
</script>

<svelte:head>
	<title>FitPrep</title>
</svelte:head>

<div class="app">
	<main class="content" class:with-nav={showNav}>
		{@render children()}
	</main>
	{#if showNav}<BottomNav />{/if}
</div>

<style>
	.app {
		max-width: 480px;
		min-height: 100dvh;
		margin: 0 auto;
		background: var(--color-bg);
		display: flex;
		flex-direction: column;
		box-shadow: 0 0 40px rgba(0, 0, 0, 0.06);
	}
	.content {
		flex: 1;
		padding: 0 var(--space-page) 24px;
		display: flex;
		flex-direction: column;
	}
</style>
