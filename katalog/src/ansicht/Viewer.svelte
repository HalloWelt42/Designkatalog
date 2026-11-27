<script>
  // Ansicht: feste Kopfleiste über der Demo im Geräterahmen.
  import { onMount } from 'svelte';
  import '@fontsource/barlow/latin-400.css';
  import '@fontsource/barlow/latin-600.css';
  import '@fortawesome/fontawesome-free/css/fontawesome.min.css';
  import '@fortawesome/fontawesome-free/css/solid.min.css';
  import { prefs, applyPrefs, syncPrefsAcrossWindows, onSystemThemeChange } from '@designkatalog/demo-kit';
  import TopBar from './TopBar.svelte';
  import Stage from './Stage.svelte';
  import { view, currentDesign, currentDemo, writeUrl } from './view-state.svelte.js';

  $effect(() => {
    void prefs.theme;
    void prefs.scale;
    applyPrefs();
  });

  $effect(() => {
    void view.design;
    void view.demo;
    void view.device;
    void view.landscape;
    void view.el;
    writeUrl();
    const demo = currentDemo();
    document.title = demo ? `${currentDesign()?.name} · ${demo.title} - Designkatalog` : 'Ansicht - Designkatalog';
  });

  onMount(() => {
    const offSync = syncPrefsAcrossWindows();
    const offSystem = onSystemThemeChange(() => applyPrefs());
    return () => {
      offSync();
      offSystem();
    };
  });
</script>

<div class="viewer">
  <TopBar />
  {#if currentDemo()}
    <Stage />
  {:else}
    <p class="empty">Für dieses Design gibt es noch keine Seite.</p>
  {/if}
</div>

<style>
  :global(body) {
    overflow: hidden;
  }
  .viewer {
    display: flex;
    flex-direction: column;
    height: 100dvh;
  }
  .empty {
    padding: 2rem;
    color: var(--muted);
  }
</style>
