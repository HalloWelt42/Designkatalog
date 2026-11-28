<script>
  // strukturblick/share-bar - Anteilsbalken (Vorgabe A14): Teile nebeneinander in einer Mulde, Breite nach Anteil.
  // profile ist der Profilbalken im Spaltenkopf (.tb-anteil, 8 px, Teile bündig), types das Typband der Statistik
  // (.an-typband, halbe Zeilenhöhe, 2 px Lücke, erhabene Teile), usage die Belegung der Ablage (.vw-belegung, 14 px).
  // Jeder Teil nennt Name und Wert im Hinweis; label beschreibt das Ganze für Vorleser.
  import { METER_FILLS } from './classes.js';

  /**
   * @typedef {{ value: number, label: string, tone?: string }} Part
   * @type {{ parts: Part[], total?: number, variant?: 'profile' | 'types' | 'usage', label?: string, class?: string }}
   */
  let { parts, total, variant = 'profile', label, class: className = '' } = $props();

  const sum = $derived(total ?? parts.reduce((s, p) => s + p.value, 0));
  const tracks = {
    profile: 'h-2',
    types: 'h-[calc(var(--sb-zeile)/2)] gap-0.5',
    usage: 'h-3.5',
  };
  const show = (v) => v.toLocaleString('de-DE');
</script>

<div
  data-el="strukturblick/share-bar"
  role="img"
  aria-label={label ?? parts.map((p) => `${p.label} ${show(p.value)}`).join(', ')}
  class={['flex overflow-hidden bg-sb-mulde sb-mulde', tracks[variant], className]}
>
  {#each parts as part (part.label)}
    <span
      title={`${part.label}: ${show(part.value)}`}
      class={['block h-full shrink-0', METER_FILLS[part.tone ?? 'accent'] ?? METER_FILLS.accent, variant === 'types' && 'sb-verlauf']}
      style:width={`${sum ? (part.value / sum) * 100 : 0}%`}
    ></span>
  {/each}
</div>
