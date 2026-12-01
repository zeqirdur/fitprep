<script lang="ts">
	// Selectable chip. Renders a checkbox or radio input so it works inside normal forms.
	let {
		name,
		value,
		label,
		type = 'checkbox',
		checked = $bindable(false),
		group = $bindable()
	}: {
		name: string;
		value: string;
		label: string;
		type?: 'checkbox' | 'radio';
		checked?: boolean;
		group?: string;
	} = $props();
</script>

{#if type === 'radio'}
	<label class="chip" class:active={group === value}>
		<input class="visually-hidden" type="radio" {name} {value} bind:group />
		{label}
	</label>
{:else}
	<label class="chip" class:active={checked}>
		<input class="visually-hidden" type="checkbox" {name} {value} bind:checked />
		{label}
	</label>
{/if}

<style>
	.chip {
		display: inline-flex;
		align-items: center;
		min-height: 40px;
		padding: 0 16px;
		border-radius: var(--radius-chip);
		border: 1.5px solid var(--color-border);
		background: var(--color-white);
		cursor: pointer;
		user-select: none;
	}
	.chip.active {
		background: var(--color-primary-light);
		border-color: var(--color-primary);
		color: var(--color-primary-dark);
	}
	.chip:has(:focus-visible) {
		outline: 2px solid var(--color-primary);
		outline-offset: 2px;
	}
</style>
