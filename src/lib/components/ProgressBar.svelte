<script lang="ts">
	let { value, max, label }: { value: number; max: number; label: string } = $props();
	const percent = $derived(max > 0 ? Math.min(100, Math.round((value / max) * 100)) : 0);
</script>

<div class="bar" role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={max} aria-valuenow={value}>
	<div class="fill" style:width={`${percent}%`}></div>
</div>

<style>
	.bar {
		height: 8px;
		background: var(--color-border);
		border-radius: 999px;
		overflow: hidden;
	}
	.fill {
		height: 100%;
		background: var(--color-primary);
		border-radius: 999px;
		transition: width 0.3s;
	}
</style>
