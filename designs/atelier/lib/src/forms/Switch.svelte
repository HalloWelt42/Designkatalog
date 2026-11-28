<script>
  // atelier/switch - Schalter (G7 .at-schalter-w): kantige Wippe 26 x 14 auf --at-feld mit Rand --at-rand-stark, Griff
  // 8 x 8 in --at-griff links; an ist die Wippe eine Akzentfläche, der Griff steht rechts in Schrift auf Akzent. Ohne
  // Bewegung (1.13). Für Einstellungen, die sofort wirken; das Wort sagt, was eingeschaltet wird, der Zustand steht
  // daneben ("an", "aus") oder nur in der Wippe. Wort links (Einstellungszeile) oder rechts. Klick und Leertaste
  // schalten. Fokus als Fläche --at-hover um Wippe und Wort. Gesperrt mit Grund als Kurzinfo.
  import Reason from '../helpers/Reason.svelte';
  import { sperre } from '../helpers/sperre.js';
  import { VISUALLY_HIDDEN, TIP_ANCHOR } from '../helpers/classes.js';
  import { DISABLED } from '../actions/classes.js';
  import { CHOICE_ROW, SWITCH_TRACK, SWITCH_TRACK_ON, SWITCH_KNOB, SWITCH_KNOB_ON } from './classes.js';

  /**
   * @type {{
   *   checked?: boolean, label: string, hideLabel?: boolean, labelSide?: 'right' | 'left', state?: boolean, id?: string,
   *   describedby?: string, disabled?: boolean, reason?: string, onchange?: (checked: boolean) => void, class?: string
   * }}
   */
  let { checked = $bindable(false), label, hideLabel = false, labelSide = 'right', state = false, id, describedby, disabled = false, reason, onchange, class: className = '' } = $props();

  const uid = $props.id();
  const lock = $derived(sperre(disabled, reason, `grund-${uid}`));
  const described = $derived([describedby, lock.attrs['aria-describedby']].filter(Boolean).join(' ') || undefined);

  function toggle() {
    checked = !checked;
    onchange?.(checked);
  }
</script>

<span class={[TIP_ANCHOR, 'inline-flex min-w-0']}>
  <button
    type="button"
    data-el="atelier/switch"
    role="switch"
    {id}
    aria-checked={checked}
    aria-describedby={described}
    aria-disabled={lock.attrs['aria-disabled']}
    onclick={lock.guard(toggle)}
    class={[CHOICE_ROW, 'gap-at-l6', labelSide === 'left' && 'flex-row-reverse', DISABLED, className]}
  >
    <span class={checked ? SWITCH_TRACK_ON : SWITCH_TRACK} aria-hidden="true"><span class={checked ? SWITCH_KNOB_ON : SWITCH_KNOB}></span></span>
    <span class={hideLabel ? VISUALLY_HIDDEN : 'min-w-0'}>{label}</span>
    {#if state}<span class="font-at-zahl text-at-einheit text-at-text-3" aria-hidden="true">{checked ? 'an' : 'aus'}</span>{/if}
  </button>
  {#if lock.reason}<Reason id={lock.id} text={lock.reason} />{/if}
</span>
