<script lang="ts">
	import type { Snippet } from 'svelte';
	import Icon from './Icon.svelte';

	let {
		title,
		kicker = '',
		backHref = '',
		backLabel = 'Zurück',
		action
	}: { title: string; kicker?: string; backHref?: string; backLabel?: string; action?: Snippet } = $props();
</script>

<header class="header">
	{#if backHref}
		<a class="back" href={backHref}><Icon name="chevron-left" size={20} />{backLabel}</a>
	{/if}
	<div class="line">
		<div>
			{#if kicker}<p class="small">{kicker}</p>{/if}
			<h1 class="title">{title}</h1>
		</div>
		{#if action}{@render action()}{/if}
	</div>
</header>

<style>
	.header {
		padding: 24px 0 8px;
	}
	.line {
		display: flex;
		justify-content: space-between;
		align-items: flex-end;
		gap: 12px;
	}
	.back {
		display: inline-flex;
		align-items: center;
		gap: 2px;
		margin: 0 0 10px -6px;
		font-size: var(--fs-small);
		font-weight: 600;
		text-decoration: none;
	}
</style>
