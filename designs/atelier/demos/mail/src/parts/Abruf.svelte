<script>
  // atelier/mail-fetch - Abruf in der Statuszeile (B12): solange abgerufen wird, dreht das Symbol (bei weniger
  // Bewegung still) und ein unbestimmter Balken läuft; sonst steht die Zeit des letzten Abrufs da. Der Zeitgeber
  // räumt beim Ende oder Abbruch auf.
  import { StatusItem, Progress, Icon, STATUS_VALUE } from '@designkatalog/atelier';

  /** @type {{ z: import('../lib/zustand.svelte.js').Mail }} */
  let { z } = $props();

  $effect(() => {
    if (!z.abruf) return;
    const t = setTimeout(() => z.abrufEnde(), 1800);
    return () => clearTimeout(t);
  });
</script>

<StatusItem prio={z.abruf ? 'immer' : 'mittel'}>
  <span data-el="atelier/mail-fetch" class="inline-flex items-center gap-at-l6">
    {#if z.abruf}
      <Progress label="Post wird abgerufen" layout="zeile" tone="akzent" icon="rotate" />
    {:else}
      <Icon name="rotate" class="text-at-text-3" />Abgerufen <span class={STATUS_VALUE}>{z.zuletzt}</span>
    {/if}
  </span>
</StatusItem>
