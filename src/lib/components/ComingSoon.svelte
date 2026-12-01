<script lang="ts">
	import Icon from './Icon.svelte';
	let { text }: { text: string } = $props();
</script>

<div class="card soon">
	<Icon name="tools" size={32} />
	<p><strong>In Arbeit</strong></p>
	<p class="small">{text}</p>
</div>

<style>
	.soon {
		display: flex;
		flex-direction: column;
		align-items: center;
		text-align: center;
		gap: 8px;
		padding: 32px 20px;
		margin-top: 16px;
		color: var(--color-text-muted);
	}
	strong {
		color: var(--color-text);
	}
</style>
