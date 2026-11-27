<script>
  // Regler für Erscheinungsbild und Schriftgröße, gleich in Katalog und Ansicht.
  // Wendet die Einstellungen am eigenen Fenster an und übernimmt Änderungen anderer Fenster.
  import { onMount } from 'svelte';
  import {
    prefs,
    setTheme,
    stepScale,
    applyPrefs,
    syncPrefsAcrossWindows,
    onSystemThemeChange,
    SCALE,
  } from '@designkatalog/demo-kit';

  const themes = [
    { value: 'light', title: 'Hell', icon: 'fa-sun' },
    { value: 'dark', title: 'Dunkel', icon: 'fa-moon' },
    { value: 'system', title: 'System', icon: 'fa-circle-half-stroke' },
  ];

  $effect(() => {
    void prefs.theme;
    void prefs.scale;
    applyPrefs();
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

<div class="group" role="radiogroup" aria-label="Erscheinungsbild">
  {#each themes as theme (theme.value)}
    <button
      type="button"
      class="tool"
      class:active={prefs.theme === theme.value}
      role="radio"
      aria-checked={prefs.theme === theme.value}
      title={theme.title}
      onclick={() => setTheme(theme.value)}
    >
      <i class="fa-solid {theme.icon}" aria-hidden="true"></i><span class="sr">{theme.title}</span>
    </button>
  {/each}
</div>

<div class="group" aria-label="Schriftgröße">
  <button type="button" class="tool" title="Schrift kleiner" disabled={prefs.scale <= SCALE.min} onclick={() => stepScale(-1)}>
    <i class="fa-solid fa-minus" aria-hidden="true"></i><span class="sr">Schrift kleiner</span>
  </button>
  <button type="button" class="tool scale" title="Schriftgröße zurücksetzen" disabled={prefs.scale === SCALE.base} onclick={() => stepScale(0)}>
    {Math.round(prefs.scale * 100)}%
  </button>
  <button type="button" class="tool" title="Schrift größer" disabled={prefs.scale >= SCALE.max} onclick={() => stepScale(1)}>
    <i class="fa-solid fa-plus" aria-hidden="true"></i><span class="sr">Schrift größer</span>
  </button>
</div>

<style>
  .group {
    display: flex;
    align-items: center;
    gap: 0.15rem;
  }
  .scale {
    min-width: 3.6rem;
    font-variant-numeric: tabular-nums;
  }
</style>
