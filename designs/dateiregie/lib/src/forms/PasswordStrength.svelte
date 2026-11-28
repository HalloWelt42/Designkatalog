<script>
  // dateiregie/password-strength - Kennwortstärke (Abschnitt 4 password-strength): vier Balken je 6 px (wie der
  // Balken, Ecke 3 px) in einem Raster vier, gefüllt in --dr-gefahr (schwach), --dr-warn (mittel) oder --dr-gut
  // (stark), leer in --dr-flaeche-2. Darunter Leuchte und Wort (Form spricht mit), wahlweise die Prüfpunkte mit
  // Haken oder Strich. Die Stufe kommt aus dem Kennwort (password) oder fest (level).
  import Icon from '../foundations/Icon.svelte';
  import StatusLight from '../display/StatusLight.svelte';
  import { STAERKEN, REGELN, staerkeVon } from './password.js';

  /** @type {{ password?: string, level?: 0 | 1 | 2 | 3 | 4, showRules?: boolean, class?: string }} */
  let { password = '', level, showRules = false, class: className = '' } = $props();

  const stufe = $derived(STAERKEN[level ?? staerkeVon(password)]);
  const BAR = { aus: 'bg-dr-flaeche-2', gefahr: 'bg-dr-gefahr', warn: 'bg-dr-warn', gut: 'bg-dr-gut' };
  const LIGHT = { aus: 'aus', gefahr: 'fehler', warn: 'warn', gut: 'gut' };
</script>

<div data-el="dateiregie/password-strength" class={['grid min-w-0 gap-1.5', className]}>
  <div class="grid grid-cols-4 gap-2" aria-hidden="true">
    {#each [1, 2, 3, 4] as n (n)}
      <span class={['h-1.5 rounded-dr-r1', n <= stufe.balken ? BAR[stufe.ton] : BAR.aus]}></span>
    {/each}
  </div>
  <p class="text-dr-klein text-dr-text-2" aria-live="polite">
    <StatusLight tone={LIGHT[stufe.ton]}>Stärke: {stufe.wort}</StatusLight>
  </p>
  {#if showRules}
    <ul class="m-0 grid list-none gap-0.5 p-0 text-dr-marke text-dr-text-2">
      {#each REGELN as regel (regel.id)}
        {@const ok = regel.test(password)}
        <li class="flex items-center gap-2">
          <Icon name={ok ? 'check' : 'minus'} fixed class={ok ? 'text-dr-gut' : 'text-dr-text-3'} />
          <span>{regel.wort}</span><span class="dr-nur-vorleser">{ok ? 'erfüllt' : 'offen'}</span>
        </li>
      {/each}
    </ul>
  {/if}
</div>
