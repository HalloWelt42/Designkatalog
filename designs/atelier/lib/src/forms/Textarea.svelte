<script>
  // atelier/textarea - Textbereich (A12): 12,5 px auf --at-feld, Rand --at-rand, Innenrand 4 px, mindestens 50 px,
  // senkrecht ziehbar; variant ki ist das Anweisungsfeld der KI-Werkzeuge (.be-ki, ohne Ecke, 54 px, Zeilenhöhe 1,35).
  // Schreibmarke färbt die Fläche --at-flaeche-2. Mit maxlength zählt es die Zeichen rechts unter dem Feld in
  // Chakra Petch ("118 / 400"), wird es knapp, steht die Zahl in --at-warn. error tönt den Grund.
  import Reason from '../helpers/Reason.svelte';
  import { sperre } from '../helpers/sperre.js';
  import { INPUT_BASE, INPUT_ERROR, TEXTAREA_VARIANTS, FIELD_DISABLED } from './classes.js';
  import { TIP_ANCHOR } from '../helpers/classes.js';

  /**
   * @type {{
   *   value?: string, variant?: 'standard' | 'ki', rows?: number, maxlength?: number, placeholder?: string, id?: string,
   *   label?: string, describedby?: string, error?: string | boolean, disabled?: boolean, reason?: string, readonly?: boolean,
   *   oninput?: (value: string) => void, class?: string, [key: string]: any
   * }}
   */
  let {
    value = $bindable(''),
    variant = 'standard',
    rows = 3,
    maxlength,
    placeholder,
    id,
    label,
    describedby,
    error,
    disabled = false,
    reason,
    readonly = false,
    oninput,
    class: className = '',
    ...rest
  } = $props();

  const uid = $props.id();
  const lock = $derived(sperre(disabled, reason, `grund-${uid}`));
  const countId = $derived(`zaehler-${uid}`);
  const described = $derived([describedby, maxlength ? countId : undefined, lock.attrs['aria-describedby']].filter(Boolean).join(' ') || undefined);
  const tight = $derived(maxlength !== undefined && value.length > maxlength * 0.9);
</script>

<span data-el="atelier/textarea" class={[TIP_ANCHOR, 'grid w-full min-w-0 gap-at-l2']}>
  <textarea
    {id}
    bind:value
    {rows}
    {maxlength}
    {placeholder}
    aria-label={label}
    aria-describedby={described}
    aria-invalid={error ? 'true' : undefined}
    aria-disabled={lock.attrs['aria-disabled']}
    readonly={readonly || lock.on}
    spellcheck="true"
    lang="de"
    oninput={() => oninput?.(value)}
    class={[INPUT_BASE, TEXTAREA_VARIANTS[variant], 'w-full', error && INPUT_ERROR, lock.on && FIELD_DISABLED, className]}
    {...rest}
  ></textarea>
  {#if maxlength}
    <span id={countId} class={['justify-self-end font-at-zahl text-at-einheit tabular-nums whitespace-nowrap', tight ? 'text-at-warn' : 'text-at-text-3']}>
      {value.length.toLocaleString('de-DE')} / {maxlength.toLocaleString('de-DE')}<span class="at-nur-vorleser"> Zeichen</span>
    </span>
  {/if}
  {#if lock.reason}<Reason id={lock.id} text={lock.reason} />{/if}
</span>
