<script lang="ts">
	import { enhance } from '$app/forms';
	import ChoiceCard from '#lib/components/ChoiceCard.svelte';
	import Chip from '#lib/components/Chip.svelte';
	import Icon from '#lib/components/Icon.svelte';
	import Alert from '#lib/components/Alert.svelte';
	import { DAY_SHORT, allergenLabel, cuisineLabel, sportLabel } from '#lib/labels.ts';

	let { data, form } = $props();

	const TOTAL = 6;
	// Initial values only (the questionnaire is not re-filled while open).
	const e = (() => data.existing)();

	let step = $state(1);
	let submitting = $state(false);
	let clientErrors = $state<Record<string, string>>({});

	// Form state (pre-filled when editing an existing profile)
	let goal = $state(e?.goal ?? '');
	let sex = $state(e?.sex ?? '');
	let age = $state(e?.age?.toString() ?? '');
	let heightCm = $state(e?.heightCm?.toString() ?? '');
	let weightKg = $state(e?.weightKg?.toString() ?? '');
	let sport = $state(e?.sport ?? '');
	let trainingDays = $state<boolean[]>(DAY_SHORT.map((_, i) => e?.trainingDays.includes(i) ?? false));
	let experience = $state(e?.experience ?? '');
	let vegetarian = $state(e?.vegetarian ?? false);
	let allergies = $state<Record<string, boolean>>(
		Object.fromEntries(Object.keys(allergenLabel).map((k) => [k, e?.allergies.includes(k as never) ?? false]))
	);
	let cuisines = $state<Record<string, boolean>>(
		Object.fromEntries(Object.keys(cuisineLabel).map((k) => [k, e?.cuisines.includes(k as never) ?? false]))
	);
	let cookingStyle = $state(e?.cookingStyle ?? '');

	const errors = $derived({ ...(form?.errors ?? {}), ...clientErrors });

	$effect(() => {
		if (form?.step) step = form.step;
	});

	const inRange = (v: string, min: number, max: number) => {
		const n = Number(v.replace(',', '.'));
		return v.trim() !== '' && Number.isFinite(n) && n >= min && n <= max;
	};

	function validateStep(s: number): Record<string, string> {
		const err: Record<string, string> = {};
		if (s === 1 && !goal) err.goal = 'Bitte wähle ein Ziel.';
		if (s === 2) {
			if (!sex) err.sex = 'Bitte wähle eine Angabe.';
			if (!inRange(age, 14, 99)) err.age = 'Bitte ein Alter zwischen 14 und 99 Jahren eingeben.';
			if (!inRange(heightCm, 120, 230)) err.heightCm = 'Bitte eine Grösse zwischen 120 und 230 cm eingeben.';
			if (!inRange(weightKg, 30, 250)) err.weightKg = 'Bitte ein Gewicht zwischen 30 und 250 kg eingeben.';
		}
		if (s === 3) {
			if (!sport) err.sport = 'Bitte wähle deine Sportart.';
			if (!trainingDays.some(Boolean)) err.trainingDays = 'Bitte mindestens einen Trainingstag wählen.';
		}
		if (s === 4 && !experience) err.experience = 'Bitte wähle deine Kocherfahrung.';
		if (s === 6 && !cookingStyle) err.cookingStyle = 'Bitte wähle deinen Kochstil.';
		return err;
	}

	function next() {
		clientErrors = validateStep(step);
		if (Object.keys(clientErrors).length === 0 && step < TOTAL) {
			step += 1;
			window.scrollTo({ top: 0 });
		}
	}

	function back() {
		clientErrors = {};
		if (step > 1) step -= 1;
	}
</script>

<svelte:head><title>Fragebogen – FitPrep</title></svelte:head>

<form
	method="POST"
	class="quiz"
	novalidate
	use:enhance={({ cancel }) => {
		clientErrors = validateStep(step);
		if (Object.keys(clientErrors).length > 0) {
			cancel();
			return;
		}
		submitting = true;
		return async ({ update }) => {
			await update({ reset: false });
			submitting = false;
		};
	}}
>
	<div class="top">
		{#if step > 1}
			<button type="button" class="icon-btn" onclick={back} aria-label="Vorherige Frage"><Icon name="chevron-left" /></button>
		{:else}
			<a class="icon-btn" href={e ? '/profil' : '/willkommen'} aria-label="Zurück"><Icon name="chevron-left" /></a>
		{/if}
		<span class="counter">Frage {step} von {TOTAL}</span>
		<span class="icon-btn" aria-hidden="true"></span>
	</div>
	<div class="progress" aria-hidden="true"><div style:width={`${(step / TOTAL) * 100}%`}></div></div>

	<!-- 1 Ziel -->
	<section hidden={step !== 1}>
		<h1 class="title">Was ist dein Ziel?</h1>
		<p class="small">Danach richten wir deine Kalorien aus.</p>
		<div class="stack options">
			<ChoiceCard name="goal" value="abnehmen" title="Abnehmen" description="Leichtes Kaloriendefizit" bind:group={goal} />
			<ChoiceCard name="goal" value="halten" title="Gewicht halten" description="Fit bleiben, Leistung halten" bind:group={goal} />
			<ChoiceCard name="goal" value="aufbauen" title="Muskelaufbau" description="Leichter Überschuss, viel Protein" bind:group={goal} />
		</div>
		{#if errors.goal}<p class="error-text">{errors.goal}</p>{/if}
	</section>

	<!-- 2 Körperdaten -->
	<section hidden={step !== 2}>
		<h1 class="title">Erzähl uns etwas über dich</h1>
		<p class="small">Wird nur für die Berechnung deines Kalorienbedarfs verwendet.</p>
		<div class="field options">
			<fieldset>
				<legend>Geschlecht</legend>
				<div class="row">
					<Chip type="radio" name="sex" value="w" label="Weiblich" bind:group={sex} />
					<Chip type="radio" name="sex" value="m" label="Männlich" bind:group={sex} />
					<Chip type="radio" name="sex" value="d" label="Divers" bind:group={sex} />
				</div>
			</fieldset>
			{#if errors.sex}<p class="error-text">{errors.sex}</p>{/if}
		</div>
		<div class="field">
			<label for="age">Alter (Jahre)</label>
			<input id="age" class="input" name="age" inputmode="numeric" bind:value={age} aria-invalid={!!errors.age} placeholder="z. B. 22" />
			{#if errors.age}<p class="error-text">{errors.age}</p>{/if}
		</div>
		<div class="field">
			<label for="heightCm">Grösse (cm)</label>
			<input id="heightCm" class="input" name="heightCm" inputmode="numeric" bind:value={heightCm} aria-invalid={!!errors.heightCm} placeholder="z. B. 180" />
			{#if errors.heightCm}<p class="error-text">{errors.heightCm}</p>{/if}
		</div>
		<div class="field">
			<label for="weightKg">Gewicht (kg)</label>
			<input id="weightKg" class="input" name="weightKg" inputmode="decimal" bind:value={weightKg} aria-invalid={!!errors.weightKg} placeholder="z. B. 75" />
			{#if errors.weightKg}<p class="error-text">{errors.weightKg}</p>{/if}
		</div>
	</section>

	<!-- 3 Sport -->
	<section hidden={step !== 3}>
		<h1 class="title">Wie trainierst du?</h1>
		<p class="small">An Trainingstagen planen wir 300 kcal mehr ein.</p>
		<div class="stack options">
			{#each Object.entries(sportLabel) as [value, label] (value)}
				<ChoiceCard name="sport" {value} title={label} bind:group={sport} />
			{/each}
		</div>
		{#if errors.sport}<p class="error-text">{errors.sport}</p>{/if}
		<div class="field options">
			<fieldset>
				<legend>Trainingstage</legend>
				<div class="row">
					{#each DAY_SHORT as d, i (d)}
						<Chip name="trainingDays" value={String(i)} label={d} bind:checked={trainingDays[i]} />
					{/each}
				</div>
			</fieldset>
			{#if errors.trainingDays}<p class="error-text">{errors.trainingDays}</p>{/if}
		</div>
	</section>

	<!-- 4 Kocherfahrung -->
	<section hidden={step !== 4}>
		<h1 class="title">Wie gut kannst du kochen?</h1>
		<p class="small">Wir schlagen dir passende Rezepte vor.</p>
		<div class="stack options">
			<ChoiceCard name="experience" value="einsteiger" title="Einsteiger:in" description="Einfache Rezepte, höchstens 30 Minuten" bind:group={experience} />
			<ChoiceCard name="experience" value="erfahren" title="Etwas Erfahrung" description="Auch mal ein mittleres Rezept" bind:group={experience} />
			<ChoiceCard name="experience" value="profi" title="Profi" description="Alle Schwierigkeitsgrade" bind:group={experience} />
		</div>
		{#if errors.experience}<p class="error-text">{errors.experience}</p>{/if}
	</section>

	<!-- 5 Ernährung -->
	<section hidden={step !== 5}>
		<h1 class="title">Was isst du gerne?</h1>
		<p class="small">Alles optional – du kannst auch einfach weiter.</p>
		<div class="field options">
			<fieldset>
				<legend>Ernährung</legend>
				<div class="row"><Chip name="vegetarian" value="on" label="Vegetarisch" bind:checked={vegetarian} /></div>
			</fieldset>
		</div>
		<div class="field">
			<fieldset>
				<legend>Unverträglichkeiten (werden nie vorgeschlagen)</legend>
				<div class="row">
					{#each Object.entries(allergenLabel) as [value, label] (value)}
						<Chip name="allergies" {value} {label} bind:checked={allergies[value]} />
					{/each}
				</div>
			</fieldset>
		</div>
		<div class="field">
			<fieldset>
				<legend>Lieblingsküchen (werden bevorzugt)</legend>
				<div class="row">
					{#each Object.entries(cuisineLabel) as [value, label] (value)}
						<Chip name="cuisines" {value} {label} bind:checked={cuisines[value]} />
					{/each}
				</div>
			</fieldset>
		</div>
	</section>

	<!-- 6 Kochstil -->
	<section hidden={step !== 6}>
		<h1 class="title">Wie kochst du am liebsten?</h1>
		<p class="small">Bestimmt, wie dein Wochenplan aufgebaut ist.</p>
		<div class="stack options">
			<ChoiceCard name="cookingStyle" value="mealprep" title="Meal Prep" description="Einmal kochen, mehrere Tage essen" bind:group={cookingStyle} />
			<ChoiceCard name="cookingStyle" value="frisch" title="Täglich frisch" description="Jeden Tag etwas anderes" bind:group={cookingStyle} />
			<ChoiceCard name="cookingStyle" value="vorrat" title="Mit dem, was da ist" description="Flexibel mit vorhandenen Zutaten" bind:group={cookingStyle} />
		</div>
		{#if errors.cookingStyle}<p class="error-text">{errors.cookingStyle}</p>{/if}
	</section>

	{#if form?.errors && !submitting}
		<Alert type="error">Bitte prüfe die markierten Angaben.</Alert>
	{/if}

	<div class="footer">
		{#if step < TOTAL}
			<button type="button" class="btn btn-primary" onclick={next}>Weiter</button>
		{:else}
			<button type="submit" class="btn btn-primary" disabled={submitting}>
				{submitting ? 'Plan wird erstellt …' : 'Plan erstellen'}
			</button>
		{/if}
	</div>
</form>

<style>
	.quiz {
		flex: 1;
		display: flex;
		flex-direction: column;
		padding-top: 12px;
	}
	.top {
		display: flex;
		align-items: center;
		justify-content: space-between;
		height: 44px;
	}
	.counter {
		font-size: var(--fs-small);
		font-weight: 600;
	}
	.icon-btn {
		width: 44px;
		height: 44px;
		display: grid;
		place-items: center;
		background: none;
		border: 0;
		color: var(--color-text);
		cursor: pointer;
		margin-left: -10px;
	}
	.progress {
		height: 6px;
		background: var(--color-border);
		border-radius: 999px;
		margin: 8px 0 28px;
		overflow: hidden;
	}
	.progress div {
		height: 100%;
		background: var(--color-primary);
		transition: width 0.3s;
	}
	section .small {
		margin-top: 6px;
	}
	.options {
		margin-top: 20px;
	}
	.footer {
		margin-top: auto;
		padding-top: 24px;
	}
</style>
