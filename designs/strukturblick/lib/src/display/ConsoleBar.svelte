<script>
  // strukturblick/console-bar - Konsolenleiste, eingeklappt (Vorgabe D1): unten im Hauptbereich jeder Ansicht. Zeigt die
  // Sprache als Segmentwahl, den letzten Ausdruck gekürzt in Mono und --text-3, die Trefferzahl als Abzeichen und
  // "Öffnen", das die Abfragekonsole aufklappt. In einem schmalen Feld bleibt von der Sprachwahl nur die gewählte.
  import Icon from '../foundations/Icon.svelte';
  import Badge from './Badge.svelte';
  import Segmented from '../actions/Segmented.svelte';
  import Button from '../actions/Button.svelte';
  import { QUERY_LANGS } from './classes.js';

  /**
   * @type {{ lang?: string, expression?: string, hits?: number, onopen?: () => void, class?: string }}
   */
  let { lang = $bindable('jq'), expression = '', hits, onopen, class: className = '' } = $props();
</script>

<div
  data-el="strukturblick/console-bar"
  class={['@container flex min-h-[calc(var(--sb-knopf-hoehe)+0.75rem)] min-w-0 shrink-0 items-center gap-3 bg-sb-panel-2 px-3 text-sb-klein text-sb-text-2 sb-erhaben-flach', className]}
>
  <Icon name="terminal" />
  <Segmented options={QUERY_LANGS} bind:value={lang} label="Sprache der Abfrage" />
  <span class="min-w-0 flex-1 truncate font-sb-mono text-sb-text-3" title={expression}>{expression}</span>
  <span class="ml-auto flex shrink-0 items-center gap-2">
    {#if hits !== undefined}<Badge font="sans">{hits.toLocaleString('de-DE')} Treffer</Badge>{/if}
    <Button icon="chevron-up" onclick={onopen}>Öffnen</Button>
  </span>
</div>
