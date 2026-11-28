<script>
  // atelier/progress - Fortschritt (C10 .ki-lauf .balken, B12 .lauf): Spur 4 px auf --at-feld, Füllung in der Farbe des
  // Rechenorts (flieder über die Leitstelle, akzent, gut, neutral), bestimmt mit fester Breite ohne Übergang.
  // Ohne value unbestimmt: ein Stück wandert gleichmäßig; bei weniger Bewegung steht es still in der Mitte (1.13).
  // Darüber wahlweise Beschriftung (label) mit Wert rechts in Chakra Petch ("45 %" oder valueText wie "Schritt 2 von 4");
  // layout zeile legt Symbol, Wort, Balken (70 px) und Wert in eine Zeile wie in der Statuszeile.
  import Icon from '../foundations/Icon.svelte';
  import { BAR_TRACK, BAR_FILL } from './classes.js';

  /**
   * @type {{ value?: number | null, max?: number, label: string, valueText?: string, showLabel?: boolean,
   *   tone?: 'flieder' | 'akzent' | 'gut' | 'warn' | 'gefahr' | 'neutral', icon?: string, layout?: 'block' | 'zeile', class?: string }}
   */
  let { value = null, max = 100, label, valueText, showLabel = true, tone = 'flieder', icon, layout = 'block', class: className = '' } = $props();

  const determinate = $derived(typeof value === 'number' && Number.isFinite(value));
  const percent = $derived(determinate ? Math.round((Math.min(max, Math.max(0, /** @type {number} */ (value))) / max) * 100) : 0);
  const shown = $derived(valueText ?? (determinate ? `${percent} %` : 'läuft'));
  const toneText = { flieder: 'text-at-flieder', akzent: 'text-at-akzent', gut: 'text-at-gut', warn: 'text-at-warn', gefahr: 'text-at-gefahr', neutral: 'text-at-text-2' };
</script>

{#snippet balken(cls)}
  <span
    role="progressbar"
    aria-label={label}
    aria-valuemin={determinate ? 0 : undefined}
    aria-valuemax={determinate ? max : undefined}
    aria-valuenow={determinate ? value : undefined}
    aria-valuetext={shown}
    class={[BAR_TRACK, cls]}
  >
    {#if determinate}
      <span class={['block h-full', BAR_FILL[tone]]} style="width: {percent}%"></span>
    {:else}
      <span class={['at-lauf absolute inset-y-0 left-0 w-[35%]', BAR_FILL[tone]]}></span>
    {/if}
  </span>
{/snippet}

{#if layout === 'zeile'}
  <span data-el="atelier/progress" class={['inline-flex min-w-0 items-center gap-at-l6 text-at-status whitespace-nowrap', toneText[tone], className]}>
    {#if icon}<Icon name={icon} />{/if}
    {#if showLabel}<span class="min-w-0 truncate">{label}</span>{/if}
    {@render balken('w-[calc(4.375rem*var(--at-faktor))] shrink-0')}
    <span class="font-at-zahl text-at-text">{shown}</span>
  </span>
{:else}
  <div data-el="atelier/progress" class={['grid min-w-0 gap-at-l4', className]}>
    {#if showLabel}
      <span class="flex min-w-0 items-baseline gap-at-l6 text-at-status">
        {#if icon}<Icon name={icon} class={toneText[tone]} />{/if}
        <span class="min-w-0 flex-1 truncate text-at-text-2">{label}</span>
        <span class="font-at-zahl whitespace-nowrap text-at-text">{shown}</span>
      </span>
    {/if}
    {@render balken('w-full')}
  </div>
{/if}

<style>
  /* unbestimmt: das Stück wandert gleichmäßig von links nach rechts; bei weniger Bewegung steht es in der Mitte */
  .at-lauf {
    animation: at-lauf 1.6s linear infinite;
  }
  @keyframes at-lauf {
    from {
      transform: translateX(-100%);
    }
    to {
      transform: translateX(290%);
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .at-lauf {
      animation: none;
      transform: translateX(93%);
    }
  }
</style>
