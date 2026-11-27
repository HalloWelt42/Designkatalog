<script>
  // mirage/toast-stack - Bereich für Meldungen (z-50, aria-live): unten rechts (Telefon unten über die volle Breite),
  // oben rechts oder unten mittig. Meldungen erscheinen mit Deckkraft und Skalierung von 95 % (150 ms) und gehen in 75 ms.
  // inline legt den Bereich in den Fluss (für Musterseiten), sonst liegt er fest über der Seite.
  import { scale } from 'svelte/transition';
  import { flip } from 'svelte/animate';
  import Toast from './Toast.svelte';

  /**
   * @type {{
   *   toasts: { items: Array<{ id: string, tone: 'success' | 'info' | 'warning' | 'error', title: string, text?: string }>, dismiss: (id: string) => void },
   *   position?: 'bottom-right' | 'top-right' | 'bottom-center',
   *   inline?: boolean,
   *   label?: string,
   *   class?: string
   * }}
   */
  let { toasts, position = 'bottom-right', inline = false, label = 'Meldungen', class: className = '' } = $props();

  const positions = {
    'bottom-right': 'inset-x-4 bottom-4 items-end sm:left-auto',
    'top-right': 'inset-x-4 top-4 items-end sm:left-auto',
    'bottom-center': 'inset-x-4 bottom-4 items-center',
  };
  const reduce = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
</script>

<section
  data-el="mirage/toast-stack"
  aria-label={label}
  aria-live="polite"
  class={['pointer-events-none z-50 flex flex-col gap-3', inline ? 'relative items-end' : ['fixed', positions[position]], className]}
>
  {#each toasts.items as toast (toast.id)}
    <div
      class="flex w-full justify-end"
      role={toast.tone === 'error' ? 'alert' : 'status'}
      animate:flip={{ duration: reduce ? 0 : 150 }}
      in:scale={{ start: 0.95, duration: reduce ? 0 : 150 }}
      out:scale={{ start: 0.95, duration: reduce ? 0 : 75 }}
    >
      <Toast tone={toast.tone} title={toast.title} text={toast.text} ondismiss={() => toasts.dismiss(toast.id)} />
    </div>
  {/each}
</section>
