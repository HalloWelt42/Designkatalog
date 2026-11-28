<script>
  // dateiregie/status-bar - Statuszeile (Vorgabe B10): umrandete Zeile 36 px mit Ecke 4 px als letztes Glied der
  // Arbeitsfläche, kein Balken über die volle Breite. In Ruhe: Ordnersymbol und Pfad in Code-Schrift, rechts die
  // Version in Chakra Petch. Während einer Arbeit (work): Leuchte, Text der Arbeit (kürzt mit Auslassung), Balken
  // 144 x 6 px bestimmt oder unbestimmt und, wenn abbrechbar, ein gut sichtbarer Abbrechen-Knopf in Gefahrfarbe.
  // aria-live polite. Ist das Feld schmal, entfällt zuerst die Version, dann der Balken (Containerabfrage).
  import Icon from '../foundations/Icon.svelte';
  import StatusLight from '../display/StatusLight.svelte';
  import Button from '../actions/Button.svelte';
  import Progress from './Progress.svelte';
  import { STATUS_BAR } from './classes.js';

  /**
   * @type {{ path?: string, version?: string,
   *   work?: { text: string, value?: number | null, tone?: 'info' | 'warn' | 'fehler', bar?: boolean, cancellable?: boolean } | null,
   *   oncancel?: () => void, cancelLabel?: string, class?: string }}
   */
  let { path = '', version, work = null, oncancel, cancelLabel = 'Abbrechen', class: className = '' } = $props();
</script>

<div data-el="dateiregie/status-bar" class={['@container min-w-0', className]}>
  <footer aria-live="polite" class={STATUS_BAR}>
    {#if work}
      <StatusLight tone={work.tone ?? 'info'} />
      <span class="min-w-0 flex-1 truncate" title={work.text}>{work.text}</span>
      {#if work.bar !== false}<Progress value={work.value ?? null} label="Fortschritt der Arbeit" width="status" class="@max-md:hidden" />{/if}
      {#if work.cancellable && oncancel}<Button variant="danger" size="sm" icon="xmark" onclick={oncancel}>{cancelLabel}</Button>{/if}
    {:else}
      <Icon name="folder-open" class="text-dr-ordner" />
      <span class="dr-code min-w-0 flex-1 truncate" title={path}>{path}</span>
    {/if}
    {#if version}<span class="dr-zahl shrink-0 whitespace-nowrap text-dr-text-3 @max-sm:hidden">{version}</span>{/if}
  </footer>
</div>
