<script lang="ts">
	import Icon from '#lib/components/Icon.svelte';
	import { DAY_SHORT, cookingStyleLabel, goalLabel } from '#lib/labels.ts';
	import { formatKcal } from '#lib/format.ts';

	let { data } = $props();
</script>

<svelte:head><title>Dein Plan ist bereit – FitPrep</title></svelte:head>

<section class="ready">
	<div class="badge"><Icon name="check" size={32} /></div>
	<h1 class="title">Dein Plan ist bereit!</h1>
	<p class="small">Wir haben {data.mealCount} Mahlzeiten für diese Woche zusammengestellt.</p>

	<div class="card stack summary">
		<div class="line"><span class="small">Ziel</span><strong>{goalLabel[data.goal]}</strong></div>
		<div class="line"><span class="small">Ruhetag</span><strong>{formatKcal(data.targets.restDay)}</strong></div>
		<div class="line">
			<span class="small">Trainingstag ({data.trainingDays.map((d) => DAY_SHORT[d]).join(', ')})</span>
			<strong class="training">{formatKcal(data.targets.trainingDay)}</strong>
		</div>
		<div class="line"><span class="small">Kochstil</span><strong>{cookingStyleLabel[data.cookingStyle]}</strong></div>
	</div>

	<p class="small explain">
		So rechnen wir: Grundumsatz aus Alter, Grösse und Gewicht, mal Aktivitätsfaktor, angepasst an dein Ziel. An
		Trainingstagen kommen 300 kcal dazu. Die Rezepte passen zu deiner Kocherfahrung und deinen Unverträglichkeiten.
	</p>

	<a class="btn btn-primary" href="/plan">Zu meinem Plan</a>
</section>

<style>
	.ready {
		flex: 1;
		display: flex;
		flex-direction: column;
		gap: 12px;
		padding-top: 64px;
	}
	.badge {
		width: 64px;
		height: 64px;
		border-radius: 50%;
		background: var(--color-primary);
		color: var(--color-white);
		display: grid;
		place-items: center;
		margin-bottom: 8px;
	}
	.summary {
		margin-top: 16px;
		gap: 12px;
	}
	.line {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		gap: 12px;
	}
	.training {
		color: var(--color-training);
	}
	.explain {
		margin: 8px 0 16px;
		line-height: 1.5;
	}
	.btn {
		margin-top: auto;
	}
</style>
