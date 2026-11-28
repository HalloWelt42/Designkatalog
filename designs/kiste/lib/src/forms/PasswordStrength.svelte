<script>
  // kiste/password-strength - Kennwortstärke (Abschnitt 4, ergänzt): Balken 8 hoch in vier Stufen wie der Fortschritt
  // (Ochsenblut, Messing, Moos, Moos), ruhende Stufen Papier tief, darunter der Satz in Worten ("Gut: 14 Zeichen")
  // und was fehlt. Nie nur Farbe: Wort und Symbol nennen die Stufe. score kommt aus value (passwordScore) oder vom
  // Aufrufer (score), etwa aus einer Prüfung des Dienstes.
  import Icon from '../foundations/Icon.svelte';
  import { passwordScore } from './pruefen.js';

  /** @type {{ value?: string, score?: 0 | 1 | 2 | 3 | 4, reasons?: string[], class?: string }} */
  let { value = '', score, reasons, class: className = '' } = $props();

  const result = $derived(passwordScore(value));
  const level = $derived(score ?? result.score);
  const hints = $derived(reasons ?? result.reasons);
  const STEPS = [
    { word: 'Noch leer', icon: 'circle', text: 'text-ki-tinte-leise', bar: '' },
    { word: 'Schwach', icon: 'triangle-exclamation', text: 'text-ki-ochsenblut', bar: 'bg-ki-ochsenblut' },
    { word: 'Mittel', icon: 'hourglass-half', text: 'text-ki-messing-schrift', bar: 'bg-ki-messing' },
    { word: 'Gut', icon: 'check', text: 'text-ki-moos', bar: 'bg-ki-moos' },
    { word: 'Stark', icon: 'shield-halved', text: 'text-ki-moos', bar: 'bg-ki-moos' },
  ];
  const step = $derived(STEPS[level]);
</script>

<div data-el="kiste/password-strength" class={['grid min-w-0 gap-1.5', className]}>
  <div class="grid grid-cols-4 gap-1" role="meter" aria-valuemin="0" aria-valuemax="4" aria-valuenow={level} aria-valuetext={step.word} aria-label="Kennwortstärke">
    {#each [1, 2, 3, 4] as n (n)}
      <span class={['h-2 rounded-ki-voll', n <= level ? step.bar : 'bg-ki-papier-tief']}></span>
    {/each}
  </div>
  <p class={['flex items-start gap-2 text-ki-klein font-medium', step.text]} aria-live="polite">
    <Icon name={step.icon} variant={level ? 'solid' : 'regular'} class="mt-[0.2em] text-ki-icon-klein" />
    <span>
      {step.word}{#if value}: {value.length} Zeichen{/if}{#if level >= 3 && !hints.length}, nicht in bekannten Listen{/if}
    </span>
  </p>
  {#if hints.length}
    <ul class="m-0 grid list-none gap-0.5 p-0 text-ki-klein text-ki-tinte-leise">
      {#each hints as hint (hint)}<li class="flex items-start gap-2"><Icon name="minus" class="mt-[0.3em] text-ki-icon-klein" />{hint}</li>{/each}
    </ul>
  {/if}
</div>
