<script>
  // kiste/floating-label - Ersatz für die schwebende Beschriftung (Abschnitt 4: dem Stil fremd, Beschriftung steht
  // immer über dem Wert). Die Beschriftung sitzt fest im Feldrahmen oben (Großbuchstaben winzig 600), der Wert
  // darunter; nichts bewegt sich. Spart in dichten Formularen eine Zeile. Fokus färbt den ganzen Rahmen Messing
  // getönt und die Beschriftung Messing 700, Fehler den Grund Ochsenblut getönt; Hinweis oder Fehler darunter.
  import FieldMessage from './FieldMessage.svelte';
  import { LABEL_TEXT, LABEL_FOCUS, LABEL_ERROR } from './classes.js';

  /**
   * @type {{ value?: string, label: string, type?: string, placeholder?: string, hint?: string, error?: string,
   *   disabled?: boolean, class?: string, [key: string]: any }}
   */
  let { value = $bindable(''), label, type = 'text', placeholder, hint, error, disabled = false, class: className = '', ...rest } = $props();

  const uid = $props.id();
  const message = $derived(error ? { tone: 'error', text: error } : hint ? { tone: 'hint', text: hint } : null);
</script>

<div data-el="kiste/floating-label" class={['group/feld grid min-w-0 gap-1', className]}>
  <label
    class={[
      'grid min-h-ki-feld-gross cursor-text content-center gap-0.5 rounded-ki-2 border border-ki-feld-rand px-ki-feld-innen-x py-1.5 focus-within:bg-ki-messing-flaeche',
      disabled ? 'cursor-default bg-ki-papier-tief text-ki-tinte-leise' : error ? 'bg-ki-ochsenblut-flaeche' : 'bg-ki-papier',
    ]}
  >
    <span class={[LABEL_TEXT, error ? LABEL_ERROR : LABEL_FOCUS]}>{label}</span>
    <input
      bind:value
      {type}
      {placeholder}
      {disabled}
      aria-invalid={!!error || undefined}
      aria-describedby={message ? `meldung-${uid}` : undefined}
      class="ki-fokus-feld block w-full min-w-0 border-0 bg-transparent p-0 font-ki-text text-ki-feld text-inherit shadow-none placeholder:text-ki-tinte-leise placeholder:opacity-100 focus:bg-transparent"
      {...rest}
    />
  </label>
  {#if message}<FieldMessage id="meldung-{uid}" tone={message.tone} text={message.text} />{/if}
</div>
