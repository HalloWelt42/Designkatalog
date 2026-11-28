<script>
  // strukturblick/status-dot - Lampe (Vorgabe A7): 9 px runder Punkt, der in seiner Farbe leuchtet (Schein 8 px mal
  // --sb-leuchten, im Dunkel stark). good bereit, warn arbeitet, error gestört, idle ruhig ohne Schein.
  // plain ist der kleine Punkt ohne Schein (8 px, Reiter "wird abgelegt"). label wird Hinweis und Vorlesertext.
  import { DOT_BASE, DOT_TONES, DOT_PLAIN } from './classes.js';

  /** @type {{ tone?: 'good' | 'warn' | 'error' | 'idle', plain?: boolean, label?: string, class?: string }} */
  let { tone = 'good', plain = false, label, class: className = '' } = $props();
</script>

<span
  data-el="strukturblick/status-dot"
  role={label ? 'img' : undefined}
  aria-label={label}
  aria-hidden={label ? undefined : 'true'}
  title={label}
  class={[plain ? 'inline-block size-2 shrink-0 rounded-full' : DOT_BASE, plain ? DOT_PLAIN[tone] : DOT_TONES[tone], className]}
></span>
