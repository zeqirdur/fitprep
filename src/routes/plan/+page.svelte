<script lang="ts">
	import PageHeader from '#lib/components/PageHeader.svelte';
	import MealCard from '#lib/components/MealCard.svelte';
	import ProgressBar from '#lib/components/ProgressBar.svelte';
	import Icon from '#lib/components/Icon.svelte';
	import { DAY_LONG, DAY_SHORT, cookingStyleLabel } from '#lib/labels.ts';
	import { formatNumber } from '#lib/format.ts';
	import { isoWeek, weekDates } from '#lib/plan.ts';

	let { data } = $props();

	const dates = weekDates(new Date());
	const eaten = $derived(
		data.day.meals.filter((m) => m.done).map((m) => data.recipes[m.recipeId]).filter(Boolean)
	);
	const eatenKcal = $derived(eaten.reduce((s, r) => s + r.kcal, 0));
	const macros = $derived({
		protein: eaten.reduce((s, r) => s + r.protein, 0),
		carbs: eaten.reduce((s, r) => s + r.carbs, 0),
		fat: eaten.reduce((s, r) => s + r.fat, 0)
	});
	const isToday = $derived(data.selected === data.today);
</script>

<svelte:head><title>Mein Plan – FitPrep</title></svelte:head>

<PageHeader title="Mein Plan" kicker={`Woche ${isoWeek(new Date())}`}>
	{#snippet action()}
		<a class="profile" href="/profil" aria-label="Profil und Einstellungen"><Icon name="user-circle" size={28} /></a>
	{/snippet}
</PageHeader>

<nav class="week" aria-label="Wochentag wählen">
	{#each data.days as d (d.day)}
		<a
			href={`/plan?tag=${d.day}`}
			class="day"
			class:active={d.day === data.selected}
			aria-current={d.day === data.selected ? 'date' : undefined}
		>
			<span class="wd">{DAY_SHORT[d.day]}</span>
			<span class="num">{dates[d.day].getDate()}</span>
			<span class="dot" class:training={d.training} class:today={d.day === data.today}></span>
		</a>
	{/each}
</nav>

<div class="row tags">
	{#if data.day.training}<span class="tag training">Trainingstag · +300 kcal</span>{:else}<span class="tag">Ruhetag</span>{/if}
	<span class="tag green">{cookingStyleLabel[data.cookingStyle]}</span>
</div>

<div class="card stack eaten">
	<div class="line">
		<strong>{isToday ? 'Heute gegessen' : `${DAY_LONG[data.selected]} gegessen`}</strong>
		<span class="small">{formatNumber(eatenKcal)} von {formatNumber(data.day.targetKcal)} kcal</span>
	</div>
	<ProgressBar value={eatenKcal} max={data.day.targetKcal} label="Kalorien gegessen" />
	<p class="small">Protein {macros.protein} g · Kohlenhydrate {macros.carbs} g · Fett {macros.fat} g</p>
</div>

<div class="stack meals">
	{#each data.day.meals as meal, index (meal.mealType)}
		{@const recipe = data.recipes[meal.recipeId]}
		{#if recipe}
			<MealCard day={data.selected} {index} mealType={meal.mealType} {recipe} done={meal.done} />
		{/if}
	{:else}
		<p class="small">Für diesen Tag gibt es keine passenden Rezepte.</p>
	{/each}
</div>

{#if data.shopping.total > 0}
	<a class="card shopping" href="/einkauf">
		<span class="icon" aria-hidden="true"><Icon name="list-check" /></span>
		<span class="text">
			<strong>Einkaufsliste für die Woche</strong>
			<span class="small">
				{data.shopping.open === 0 ? 'Alles eingekauft ✓' : `${data.shopping.open} von ${data.shopping.total} Artikeln offen`}
			</span>
		</span>
		<Icon name="chevron-right" size={18} />
	</a>
{/if}

<style>
	.profile {
		color: var(--color-text);
		display: grid;
		place-items: center;
		width: 44px;
		height: 44px;
		margin-right: -8px;
	}
	.week {
		display: grid;
		grid-template-columns: repeat(7, 1fr);
		gap: 6px;
		margin: 12px 0;
	}
	.day {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 2px;
		padding: 8px 0 6px;
		border-radius: 12px;
		background: var(--color-white);
		border: 1px solid var(--color-border);
		color: var(--color-text);
		text-decoration: none;
	}
	.day.active {
		background: var(--color-primary);
		border-color: var(--color-primary);
		color: var(--color-white);
	}
	.wd {
		font-size: 11px;
	}
	.num {
		font-weight: 600;
	}
	.dot {
		width: 5px;
		height: 5px;
		border-radius: 50%;
	}
	.dot.training {
		background: var(--color-training);
	}
	.day.active .dot.training {
		background: var(--color-white);
	}
	.tags {
		margin-bottom: 12px;
	}
	.tag {
		font-size: var(--fs-small);
		padding: 6px 12px;
		border-radius: 999px;
		background: var(--color-border);
	}
	.tag.training {
		background: var(--color-training-light);
		color: #8a3f09;
	}
	.tag.green {
		background: var(--color-primary-light);
		color: var(--color-primary-dark);
	}
	.shopping {
		display: flex;
		align-items: center;
		gap: 14px;
		margin-top: 16px;
		color: inherit;
		text-decoration: none;
		background: var(--color-primary-light);
		border-color: var(--color-primary);
	}
	.shopping .icon {
		color: var(--color-primary-dark);
		display: grid;
	}
	.shopping .text {
		flex: 1;
		display: flex;
		flex-direction: column;
		gap: 2px;
	}
	.eaten {
		gap: 10px;
		margin-bottom: 16px;
	}
	.line {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		gap: 8px;
	}
</style>
