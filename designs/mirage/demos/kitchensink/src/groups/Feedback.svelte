<script>
  import { Alert, Callout, Toast, ToastStack, createToasts, Progress, Spinner, Placeholder, EmptyState, ErrorPage } from '@designkatalog/mirage';
  import Specimen from '../Specimen.svelte';

  const text = 'Kurzer Hinweistext, der beschreibt, worum es geht.';

  let showNote = $state(true);
  let value = $state(40);
  let loading = $state(false);
  let loadingTimer;

  const toasts = createToasts({ duration: 6000 });
  const samples = [
    { tone: 'success', title: 'Gespeichert', text: 'Die Änderungen sind übernommen.' },
    { tone: 'info', title: 'Hinweis', text: 'Eine neue Fassung steht bereit.' },
    { tone: 'warning', title: 'Verbindung langsam', text: 'Das Laden dauert länger als üblich.' },
    { tone: 'error', title: 'Nicht gespeichert', text: 'Die Verbindung ist abgebrochen, die Änderungen fehlen noch.' },
  ];

  let visible = $state(samples.map((sample) => sample.tone));

  function startLoading() {
    loading = true;
    clearTimeout(loadingTimer);
    loadingTimer = setTimeout(() => (loading = false), 2500);
  }
</script>

{#each [['note', 'mirage/alert-note'], ['tip', 'mirage/alert-tip'], ['important', 'mirage/alert-important'], ['warning', 'mirage/alert-warning'], ['caution', 'mirage/alert-caution']] as [type, id] (type)}
  <Specimen {id}>
    <div class="rounded-2xl bg-white p-6 dark:bg-night">
      <Alert {type}>{text} Mit einem <a href="#top">Link</a> im Text.</Alert>
      <Alert {type} title="Eigener Titel">{text}</Alert>
      {#if type === 'note'}
        {#if showNote}
          <Alert {type} title="Schließbar" ondismiss={() => (showNote = false)}>{text}</Alert>
        {:else}
          <button type="button" class="text-sm text-indigo-600 underline dark:text-indigo-400" onclick={() => (showNote = true)}>Hinweis wieder zeigen</button>
        {/if}
      {/if}
    </div>
  </Specimen>
{/each}

<Specimen id="mirage/callout">
  <div class="rounded-2xl bg-white p-6 dark:bg-night">
    <Callout title="Randnotiz">
      <p>{text}</p>
      <p>Ein zweiter Absatz in der Notiz.</p>
    </Callout>
  </div>
</Specimen>

<Specimen id="mirage/toast">
  <div class="flex flex-col items-start gap-3">
    {#each samples.filter((sample) => visible.includes(sample.tone)) as sample (sample.tone)}
      <Toast tone={sample.tone} title={sample.title} text={sample.text} ondismiss={() => (visible = visible.filter((tone) => tone !== sample.tone))} />
    {/each}
    <Toast tone="info" title="Ohne Schließtaste" />
    {#if visible.length < samples.length}
      <button type="button" class="text-sm text-indigo-600 underline dark:text-indigo-400" onclick={() => (visible = samples.map((sample) => sample.tone))}>Alle wieder zeigen</button>
    {/if}
  </div>
</Specimen>

<Specimen id="mirage/toast-stack">
  <div class="space-y-4">
    <div class="flex flex-wrap gap-2">
      {#each samples as sample (sample.tone)}
        <button
          type="button"
          onclick={() => toasts.push(sample)}
          class="rounded-xl bg-zinc-800 px-4 py-2 text-sm font-medium text-white transition duration-200 hover:bg-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60 dark:bg-indigo-700/80 dark:hover:bg-indigo-900"
        >
          {sample.title}
        </button>
      {/each}
    </div>
    <p class="text-sm text-gray-500 dark:text-zinc-400">Meldungen erscheinen unten rechts und schließen sich nach 6 Sekunden.</p>
  </div>
</Specimen>
<ToastStack {toasts} />

<Specimen id="mirage/progress">
  <div class="max-w-lg space-y-6">
    <Progress value={value} label="Hochladen" showValue />
    <Progress value={70} tone="violet" size="sm" label="Violett, klein" />
    <Progress value={25} tone="gray" label="Grau" />
    <Progress value={value} size="lg" showValue />
    <Progress value={0} label="Leer" showValue />
    <Progress value={100} label="Fertig" showValue />
    <label class="flex items-center gap-3 text-sm">
      Wert
      <input type="range" min="0" max="100" bind:value class="w-48 accent-emerald-500" />
    </label>
  </div>
</Specimen>

<Specimen id="mirage/progress-indeterminate">
  <div class="max-w-lg space-y-6">
    <Progress label="Wird vorbereitet" />
    <Progress tone="violet" size="sm" />
  </div>
</Specimen>

<Specimen id="mirage/spinner">
  <div class="flex flex-wrap items-center gap-6">
    <Spinner size="sm" />
    <Spinner />
    <Spinner size="lg" class="text-violet-500" />
    <button
      type="button"
      onclick={startLoading}
      aria-busy={loading}
      class="relative inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-black/10 bg-accent ps-4 pe-4 text-sm font-medium text-accent-foreground shadow-[inset_0px_1px_rgb(255_255_255/0.2)] hover:bg-[color-mix(in_oklab,_var(--color-accent),_transparent_10%)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60 dark:border-0"
    >
      <span class={loading ? 'opacity-0' : ''}>Anmelden</span>
      {#if loading}<Spinner size="sm" label="Anmeldung läuft" class="absolute inset-0" />{/if}
    </button>
  </div>
</Specimen>

<Specimen id="mirage/spinner-sparkle">
  <div class="flex items-center gap-6">
    <Spinner variant="sparkle" size="sm" />
    <Spinner variant="sparkle" />
    <Spinner variant="sparkle" size="lg" class="text-violet-400" />
  </div>
</Specimen>

<Specimen id="mirage/placeholder">
  <div class="grid grid-cols-1 gap-4 sm:grid-cols-3">
    <div class="rounded-2xl bg-gray-100 p-6 dark:bg-mirage">
      <Placeholder class="h-32 w-full" />
      <Placeholder shape="text" lines={3} class="mt-5" />
    </div>
    <div class="flex items-center gap-3 rounded-2xl bg-gray-100 p-6 dark:bg-mirage">
      <Placeholder shape="circle" />
      <Placeholder shape="text" lines={2} class="flex-1" />
    </div>
    <Placeholder class="aspect-[1/1.3] w-full" />
  </div>
</Specimen>

<Specimen id="mirage/placeholder-text">
  <div class="max-w-md"><Placeholder shape="text" lines={5} /></div>
</Specimen>

<Specimen id="mirage/placeholder-avatar">
  <div class="flex gap-3"><Placeholder shape="circle" class="size-7" /><Placeholder shape="circle" /><Placeholder shape="circle" class="size-20" /></div>
</Specimen>

<Specimen id="mirage/placeholder-image">
  <div class="grid grid-cols-2 gap-4 sm:grid-cols-4">
    {#each ['gray', 'violet', 'cyan', 'emerald', 'amber', 'sky', 'rose'] as tone (tone)}
      <Placeholder shape="image" {tone} label={`Bild ${tone}`} class="aspect-video rounded-2xl" />
    {/each}
  </div>
</Specimen>

<Specimen id="mirage/empty-state">
  <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
    <EmptyState icon="inbox" title="Noch keine Einträge">
      Sobald etwas angelegt ist, erscheint es hier.
      {#snippet actions()}
        <button type="button" class="inline-flex items-center gap-2 rounded-xl bg-zinc-800 px-6 py-3 text-sm font-medium text-white transition duration-200 hover:bg-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60 dark:bg-indigo-700/80 dark:hover:bg-indigo-900">Eintrag anlegen</button>
      {/snippet}
    </EmptyState>
    <EmptyState icon="magnifying-glass" title="Nichts gefunden">Andere Suchbegriffe versuchen.</EmptyState>
  </div>
</Specimen>

<Specimen id="mirage/empty-state-dashed">
  <EmptyState variant="dashed" icon="cloud-arrow-up" title="Dateien hierher ziehen">Oder eine Datei auswählen.</EmptyState>
</Specimen>

<Specimen id="mirage/error-page" bleed>
  <div class="bg-white dark:bg-night">
    <ErrorPage secondary={{ label: 'Zurück', href: '#top' }}>
      Die Seite gibt es nicht oder nicht mehr. Über die Startseite geht es weiter.
    </ErrorPage>
  </div>
</Specimen>
