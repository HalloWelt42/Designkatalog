<script>
  // kiste/input-group - Eingabegruppe (Abschnitt 4 input-group): ein Feldrahmen mit Vorsatz und Nachsatz (Einheit,
  // Währung, Vorsilbe) in leiser Schrift, getrennt durch eine leise Linie, und wahlweise einem Knopf am Ende (action,
  // etwa "Prüfen" als stiller Knopf). Fokus färbt den ganzen Rahmen Messing getönt (ki-fokus-feld-innen), Fehler
  // Ochsenblut getönt, gesperrt Papier tief. align end für Zahlen.
  import { getField } from './context.js';
  import { FIELD_SIZE, FIELD_NUMBER } from './classes.js';

  /**
   * @type {{ value?: string, before?: string, after?: string, align?: 'start' | 'end', type?: string, invalid?: boolean,
   *   disabled?: boolean, id?: string, action?: import('svelte').Snippet, class?: string, [key: string]: any }}
   */
  let { value = $bindable(''), before, after, align = 'start', type = 'text', invalid, disabled, id, action, class: className = '', ...rest } = $props();

  const field = getField();
  const isInvalid = $derived(invalid ?? field?.invalid ?? false);
  const isDisabled = $derived(disabled ?? field?.disabled ?? false);
  const ADDON = 'flex shrink-0 items-center px-ki-feld-innen-x text-ki-tinte-leise whitespace-nowrap';
</script>

<div
  data-el="kiste/input-group"
  class={[
    'ki-fokus-feld-innen flex min-h-ki-griff min-w-0 items-stretch overflow-hidden rounded-ki-2 border border-ki-feld-rand',
    isDisabled ? 'bg-ki-papier-tief text-ki-tinte-leise' : isInvalid ? 'bg-ki-ochsenblut-flaeche' : 'bg-ki-papier',
    className,
  ]}
>
  {#if before}<span class={[ADDON, 'border-r border-ki-papier-linie']}>{before}</span>{/if}
  <input
    bind:value
    {type}
    id={id ?? field?.id}
    aria-describedby={field?.describedby}
    aria-invalid={isInvalid || undefined}
    disabled={isDisabled}
    class={[
      'ki-fokus-feld block min-w-0 flex-1 border-0 bg-transparent px-ki-feld-innen-x py-0 font-ki-text text-inherit shadow-none placeholder:text-ki-tinte-leise placeholder:opacity-100 focus:bg-transparent',
      FIELD_SIZE.md,
      align === 'end' && FIELD_NUMBER,
    ]}
    {...rest}
  />
  {#if after}<span class={[ADDON, 'border-l border-ki-papier-linie']}>{after}</span>{/if}
  {#if action}<span class="flex shrink-0 items-center border-l border-ki-papier-linie">{@render action()}</span>{/if}
</div>
