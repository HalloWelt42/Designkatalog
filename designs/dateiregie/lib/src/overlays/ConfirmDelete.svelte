<script>
  // dateiregie/confirm-delete - Löschbestätigung mit Folgenvorschau (Vorgabe F3): Tafel mit Rand und Grund in
  // Gefahrfarbe, Frage fett, Satz zur Folge, Liste der betroffenen Objekte mit Pfad (rollt ab 144 px), Ablageort,
  // Hinweis auf Endgültigkeit, dann "Behalten" zuerst und der Gefahrknopf "Endgültig löschen".
  // Steht über dem Inhalt eines Fensters (Vorlagen) oder für sich. busy zeigt das Löschen als laufend und sperrt beide.
  // Erst der Gefahrknopf löst aus (onconfirm); Behalten (onkeep) schließt ohne Änderung. Fokus beim Erscheinen
  // auf "Behalten" (autofocusKeep), damit Enter nichts löscht.
  import Icon from '../foundations/Icon.svelte';
  import Button from '../actions/Button.svelte';
  import { BUTTON_ROW } from '../actions/classes.js';
  import { CODE } from '../foundations/classes.js';
  import { DANGER_PANEL, DANGER_LIST } from './classes.js';

  /**
   * @typedef {{ id?: string, name: string, path?: string, detail?: string }} Affected
   * @type {{
   *   question: string, consequence?: string, items?: Affected[], location?: string,
   *   note?: string, keepLabel?: string, confirmLabel?: string, busy?: boolean, autofocusKeep?: boolean,
   *   onkeep?: () => void, onconfirm?: () => void, class?: string
   * }}
   */
  let {
    question,
    consequence,
    items = [],
    location,
    note = 'Gelöschtes lässt sich nicht wiederherstellen.',
    keepLabel = 'Behalten',
    confirmLabel = 'Endgültig löschen',
    busy = false,
    autofocusKeep = false,
    onkeep,
    onconfirm,
    class: className = '',
  } = $props();

  const id = $props.id();

  /** @param {HTMLElement} node */
  function focusKeep(node) {
    if (autofocusKeep) queueMicrotask(() => node.querySelector('button')?.focus());
  }
</script>

<div
  data-el="dateiregie/confirm-delete"
  role="alertdialog"
  aria-labelledby="{id}-frage"
  aria-describedby="{id}-folge"
  class={[DANGER_PANEL, className]}
>
  <strong id="{id}-frage" class="flex items-start gap-2 text-dr-gross font-semibold">
    <Icon name="triangle-exclamation" class="mt-0.5 text-dr-gefahr" />
    <span class="min-w-0 dr-umbruch">{question}</span>
  </strong>
  <div id="{id}-folge" class="grid gap-2">
    {#if consequence}<p class="text-dr-klein">{consequence}</p>{/if}
    {#if items.length}
      <ul class={DANGER_LIST}>
        {#each items as item, i (item.id ?? i)}
          <li class="min-w-0">
            <span class="font-semibold dr-umbruch">{item.name}</span>
            {#if item.detail}<span class="text-dr-text-2"> · {item.detail}</span>{/if}
            {#if item.path}<span class={[CODE, 'block text-dr-text-2 dr-umbruch']}>{item.path}</span>{/if}
          </li>
        {/each}
      </ul>
    {/if}
    {#if location || note}
      <p class="text-dr-klein text-dr-text-2">
        {#if location}Gespeichert in <span class={[CODE, 'text-dr-text dr-umbruch']}>{location}</span>.{/if}
        {note}
      </p>
    {/if}
  </div>
  <div class={BUTTON_ROW} use:focusKeep>
    <Button disabled={busy} onclick={onkeep}>{keepLabel}</Button>
    <Button variant="dangerSolid" icon="trash-can" loading={busy} loadingLabel="Wird gelöscht" onclick={onconfirm}>{confirmLabel}</Button>
  </div>
</div>
