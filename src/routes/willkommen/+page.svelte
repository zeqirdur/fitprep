<svelte:head><title>Willkommen – FitPrep</title></svelte:head>

<section class="welcome">
	<div class="logo" aria-hidden="true">FP</div>
	<h1 class="title">FitPrep</h1>
	<p class="lead">Dein Essensplan, der zu deinem Training passt.</p>

	<ul class="points">
		<li><strong>Persönlicher Wochenplan</strong><span class="small">Kalorien und Mahlzeiten passend zu Ziel, Sport und Trainingstagen.</span></li>
		<li><strong>Rezepte für dein Niveau</strong><span class="small">Mit Dauer und Schwierigkeit – von einfach bis Profi.</span></li>
		<li><strong>Eigene Rezepte</strong><span class="small">Lieblingsgerichte erfassen und im Plan verwenden.</span></li>
	</ul>

	<div class="actions">
		<a class="btn btn-primary" href="/fragebogen">Los geht's</a>
		<p class="small center">6 kurze Fragen · ca. 2 Minuten · ohne Anmeldung</p>
	</div>
</section>

<style>
	.welcome {
		flex: 1;
		display: flex;
		flex-direction: column;
		gap: 12px;
		padding-top: 64px;
	}
	.logo {
		width: 64px;
		height: 64px;
		border-radius: 18px;
		background: var(--color-primary);
		color: var(--color-white);
		display: grid;
		place-items: center;
		font-weight: 700;
		font-size: 22px;
		margin-bottom: 8px;
	}
	.lead {
		font-size: var(--fs-section);
		color: var(--color-text-muted);
	}
	.points {
		list-style: none;
		padding: 0;
		margin: 24px 0;
		display: flex;
		flex-direction: column;
		gap: 10px;
	}
	.points li {
		display: flex;
		flex-direction: column;
		gap: 2px;
		padding: 14px 16px;
		background: var(--color-white);
		border: 1px solid var(--color-border);
		border-left: 4px solid var(--color-primary);
		border-radius: var(--radius-card);
	}
	.actions {
		margin-top: auto;
		display: flex;
		flex-direction: column;
		gap: 10px;
	}
	.center {
		text-align: center;
	}
</style>
