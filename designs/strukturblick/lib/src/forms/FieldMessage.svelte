<script>
  // strukturblick/field-message - Prüfmeldung unter einem Feld (Abschnitt 4 validation): Fehler als Zeile in --sb-fehler
  // mit fa-circle-exclamation, Warnung in --sb-warn, gültig als gutes Abzeichen mit Häkchen (wie "gültig" der Konsole),
  // Hilfe leise ohne Symbol. Fehler werden vorgelesen, sobald sie erscheinen (role alert).
  import Icon from '../foundations/Icon.svelte';
  import Badge from '../display/Badge.svelte';

  /**
   * @type {{ tone?: 'error' | 'warn' | 'success' | 'help', id?: string, class?: string, children: import('svelte').Snippet }}
   */
  let { tone = 'error', id, class: className = '', children } = $props();

  const tones = {
    error: { cls: 'text-sb-fehler', icon: 'circle-exclamation' },
    warn: { cls: 'text-sb-warn', icon: 'triangle-exclamation' },
    help: { cls: 'text-sb-text-3', icon: null },
  };
</script>

{#if tone === 'success'}
  <p data-el="strukturblick/field-message" {id} class={['m-0 flex', className]}>
    <Badge tone="good" icon="check" font="sans">{@render children()}</Badge>
  </p>
{:else}
  <p
    data-el="strukturblick/field-message"
    {id}
    role={tone === 'error' ? 'alert' : undefined}
    class={['m-0 flex items-baseline gap-2 text-sb-klein', tones[tone].cls, className]}
  >
    {#if tones[tone].icon}<Icon name={tones[tone].icon} class="shrink-0" />{/if}
    <span class="min-w-0">{@render children()}</span>
  </p>
{/if}
