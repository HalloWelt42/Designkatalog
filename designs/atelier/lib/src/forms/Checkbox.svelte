<script>
  // atelier/checkbox - Haken (A8 .be-haken, gebaut als button role checkbox): Kasten 11 x 11 mit Rand --at-rand-stark
  // auf --at-feld, Wort --at-text-2 mit 5 px Lücke; an ist der Kasten eine Akzentfläche mit fa-check in Schrift auf
  // Akzent (eine Fläche, kein Ring), teilweise (mixed) zeigt fa-minus. Klick auf Kasten oder Wort und Leertaste
  // schalten sofort. Fokus mit Tastatur: Fläche --at-hover um Kasten und Wort. Gesperrt mit Grund als Kurzinfo.
  // Ohne sichtbares Wort (label nur für Vorleser) bleibt nur der Kasten (Menüzeile, Tabellenkopf).
  import Icon from '../foundations/Icon.svelte';
  import Reason from '../helpers/Reason.svelte';
  import { sperre } from '../helpers/sperre.js';
  import { VISUALLY_HIDDEN, TIP_ANCHOR } from '../helpers/classes.js';
  import { DISABLED } from '../actions/classes.js';
  import { CHOICE_ROW, CHECK_BOX, CHECK_BOX_ON } from './classes.js';

  /**
   * @type {{
   *   checked?: boolean, mixed?: boolean, label: string, hideLabel?: boolean, id?: string, describedby?: string,
   *   disabled?: boolean, reason?: string, onchange?: (checked: boolean) => void, class?: string,
   *   children?: import('svelte').Snippet
   * }}
   */
  let { checked = $bindable(false), mixed = $bindable(false), label, hideLabel = false, id, describedby, disabled = false, reason, onchange, class: className = '', children } = $props();

  const uid = $props.id();
  const lock = $derived(sperre(disabled, reason, `grund-${uid}`));
  const described = $derived([describedby, lock.attrs['aria-describedby']].filter(Boolean).join(' ') || undefined);
  const on = $derived(checked || mixed);

  function toggle() {
    checked = mixed ? true : !checked;
    mixed = false;
    onchange?.(checked);
  }
</script>

<span class={[TIP_ANCHOR, 'inline-flex min-w-0']}>
  <button
    type="button"
    data-el="atelier/checkbox"
    role="checkbox"
    {id}
    aria-checked={mixed ? 'mixed' : checked}
    aria-describedby={described}
    aria-disabled={lock.attrs['aria-disabled']}
    onclick={lock.guard(toggle)}
    class={[CHOICE_ROW, DISABLED, className]}
  >
    <span class={on ? CHECK_BOX_ON : CHECK_BOX} aria-hidden="true">
      {#if mixed}<Icon name="minus" />{:else if checked}<Icon name="check" />{/if}
    </span>
    <span class={hideLabel ? VISUALLY_HIDDEN : 'min-w-0'}>{#if children}{@render children()}{:else}{label}{/if}</span>
  </button>
  {#if lock.reason}<Reason id={lock.id} text={lock.reason} />{/if}
</span>
