<script lang="ts">
	import Icon from './Icon.svelte';
	let { href, kicker = '', title }: { href: string; kicker?: string; title: string } = $props();
</script>

<a class="card list-card" {href}>
	<span>
		{#if kicker}<span class="small">{kicker}</span>{/if}
		<span class="name">{title}</span>
	</span>
	<Icon name="chevron-right" size={18} />
</a>

<style>
	.list-card {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 12px;
		color: inherit;
		text-decoration: none;
	}
	.list-card > span {
		display: flex;
		flex-direction: column;
		gap: 2px;
	}
	.list-card:hover {
		border-color: var(--color-primary);
	}
</style>
