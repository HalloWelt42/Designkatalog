<script>
  // kiste/job - Vorgang mit Stand (r18, h38): Fläche mit Titel 600 und Zustand rechts (läuft fa-rotate, wartet
  // fa-hourglass-half neutral, fertig Moos fa-check, gescheitert Ochsenblut fa-triangle-exclamation), darunter der
  // Fortschritt in Worten und Balken (läuft), ein Hinweis (wartet: worauf), ein leiser Satz (fertig, gescheitert:
  // wann, warum) und die Handlungen rechtsbündig (Snippet actions: Abbrechen, Entfernen, Wiederholen, Vorschlag
  // ansehen). Vorgänge laufen weiter, auch wenn ihre Schublade zu ist; der Stand kommt vom Dienst.
  import Panel from '../display/Panel.svelte';
  import Badge from '../display/Badge.svelte';
  import Alert from './Alert.svelte';
  import Progress from './Progress.svelte';

  /**
   * @type {{ title: string, state?: 'laeuft' | 'wartet' | 'fertig' | 'gescheitert', value?: number, step?: string,
   *   detail?: string, note?: string, noteIcon?: string, class?: string, actions?: import('svelte').Snippet }}
   */
  let { title, state = 'laeuft', value, step, detail, note, noteIcon = 'brain', class: className = '', actions } = $props();

  const states = {
    laeuft: { tone: 'neutral', icon: 'rotate', label: 'läuft' },
    wartet: { tone: 'neutral', icon: 'hourglass-half', label: 'wartet' },
    fertig: { tone: 'gut', icon: 'check', label: 'fertig' },
    gescheitert: { tone: 'gefahr', icon: 'triangle-exclamation', label: 'gescheitert' },
  };
</script>

<div data-el="kiste/job" class={['min-w-0', className]}>
  <Panel as="article">
    <div class="flex flex-wrap items-start justify-between gap-x-3 gap-y-1">
      <strong class="min-w-0 flex-1 font-semibold ki-umbruch">{title}</strong>
      <Badge tone={states[state].tone} icon={states[state].icon} label={states[state].label} />
    </div>
    {#if state === 'laeuft'}
      <Progress {value} label={step} {detail} />
    {:else if detail}
      <p class={['text-ki-klein', state === 'gescheitert' ? 'text-ki-tinte' : 'text-ki-tinte-leise']}>{detail}</p>
    {/if}
    {#if note}<Alert tone="neutral" icon={noteIcon} text={note} role="note" />{/if}
    {#if actions}<div class="flex flex-wrap items-center justify-end gap-2">{@render actions()}</div>{/if}
  </Panel>
</div>
