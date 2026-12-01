<script lang="ts">
	// Radio option rendered as a card (questionnaire).
	let {
		name,
		value,
		title,
		description = '',
		group = $bindable()
	}: { name: string; value: string; title: string; description?: string; group?: string } = $props();
</script>

<label class="choice" class:active={group === value}>
	<input type="radio" {name} {value} bind:group />
	<span>
		<strong>{title}</strong>
		{#if description}<span class="small">{description}</span>{/if}
	</span>
</label>

<style>
	.choice {
		display: flex;
		align-items: center;
		gap: 14px;
		padding: 14px 16px;
		background: var(--color-white);
		border: 1.5px solid var(--color-border);
		border-radius: var(--radius-card);
		cursor: pointer;
	}
	.choice.active {
		background: var(--color-primary-light);
		border-color: var(--color-primary);
	}
	.choice span {
		display: flex;
		flex-direction: column;
		gap: 2px;
	}
	strong {
		font-weight: 600;
	}
	input {
		width: 20px;
		height: 20px;
		accent-color: var(--color-primary);
		flex-shrink: 0;
	}
</style>
