<script lang="ts">
	import { page } from '$app/state';
	import Icon from './Icon.svelte';

	const tabs = [
		{ href: '/plan', label: 'Plan', icon: 'calendar' },
		{ href: '/rezepte', label: 'Rezepte', icon: 'chef-hat' },
		{ href: '/einkauf', label: 'Einkauf', icon: 'list-check' },
		{ href: '/zuhause', label: 'Zuhause', icon: 'home' },
		{ href: '/fortschritt', label: 'Fortschritt', icon: 'chart-line' }
	] as const;

	const isActive = (href: string) => page.url.pathname === href || page.url.pathname.startsWith(href + '/');
</script>

<nav class="nav" aria-label="Hauptnavigation">
	{#each tabs as tab (tab.href)}
		<a href={tab.href} class:active={isActive(tab.href)} aria-current={isActive(tab.href) ? 'page' : undefined}>
			<Icon name={tab.icon} />
			<span>{tab.label}</span>
		</a>
	{/each}
</nav>

<style>
	.nav {
		position: sticky;
		bottom: 0;
		display: grid;
		grid-template-columns: repeat(5, 1fr);
		height: var(--nav-height);
		background: var(--color-white);
		border-top: 1px solid var(--color-border);
		padding-bottom: env(safe-area-inset-bottom);
	}
	a {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 4px;
		color: var(--color-text-muted);
		text-decoration: none;
		font-size: var(--fs-tab);
		font-weight: 600;
	}
	a.active {
		color: var(--color-primary);
	}
</style>
