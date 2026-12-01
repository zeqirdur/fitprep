<script lang="ts">
	import type { Snippet } from 'svelte';
	let { type = 'success', children }: { type?: 'success' | 'error' | 'info'; children: Snippet } = $props();
</script>

<div class="alert {type}" role={type === 'error' ? 'alert' : 'status'}>
	{@render children()}
</div>

<style>
	.alert {
		padding: 12px 14px;
		border-radius: 10px;
		font-size: var(--fs-small);
		font-weight: 500;
		margin: 8px 0;
	}
	.success {
		background: var(--color-primary-light);
		color: var(--color-primary-dark);
	}
	.error {
		background: var(--color-error-light);
		color: var(--color-error);
	}
	.info {
		background: var(--color-training-light);
		color: #8a3f09;
	}
</style>
