<script lang="ts">
	import { page } from '$app/state';
</script>

<svelte:head><title>Fehler – FitPrep</title></svelte:head>

<div class="error-page">
	<p class="code">{page.status}</p>
	<h1 class="title">{page.status === 404 ? 'Seite nicht gefunden' : 'Etwas ist schiefgelaufen'}</h1>
	<p class="small">
		{page.status === 404
			? 'Diese Seite gibt es nicht (mehr). Vielleicht wurde das Rezept gelöscht.'
			: 'Bitte versuche es in einem Moment noch einmal.'}
	</p>
	<a class="btn btn-primary" href="/">Zurück zur Startseite</a>
</div>

<style>
	.error-page {
		display: flex;
		flex-direction: column;
		gap: 12px;
		padding-top: 80px;
		text-align: center;
	}
	.code {
		font-size: 56px;
		font-weight: 700;
		color: var(--color-primary);
	}
	.btn {
		margin-top: 16px;
	}
</style>
