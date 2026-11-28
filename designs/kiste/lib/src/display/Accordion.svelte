<script>
  // kiste/accordion - Akkordeon (Abschnitt 4): Kopfzeile wie der Abschnittskopf (Titelschrift titel-3, Gewicht
  // weight, Vorgabe 600 wie die Fragen der Vorlage, auch 500 oder 400; Linie unten), ganz als Knopf mit fa-chevron-right, der sich beim Öffnen um 90 Grad dreht (wie der Baumgriff, --ki-dauer).
  // Rechts wahlweise eine Zählung in Mono. multiple lässt mehrere offen, sonst schließt ein neuer den alten. open ist
  // bindbar (Liste der offenen Kennungen). Hover eine Papierstufe tiefer, Fokus Messingfläche. Inhalt kommt über das
  // Snippet content(item); im Antworttext der Häufigen Fragen als Lesetext.
  import Icon from '../foundations/Icon.svelte';

  /**
   * @type {{ items: { id: string, title: string, count?: string, disabled?: boolean, reason?: string }[], multiple?: boolean,
   *   open?: string[], level?: 2 | 3, weight?: 'normal' | 'medium' | 'semibold', class?: string, content: import('svelte').Snippet<[any]> }}
   */
  let { items = [], multiple = false, open = $bindable([]), level = 3, weight = 'semibold', class: className = '', content } = $props();

  const WEIGHTS = { normal: 'font-normal', medium: 'font-medium', semibold: 'font-semibold' };

  const uid = $props.id();

  function toggle(id) {
    if (open.includes(id)) open = open.filter((x) => x !== id);
    else open = multiple ? [...open, id] : [id];
  }
</script>

<div data-el="kiste/accordion" class={['grid min-w-0 gap-1', className]}>
  {#each items as item (item.id)}
    {@const on = open.includes(item.id)}
    <div class="grid min-w-0">
      <svelte:element this={`h${level}`} class="m-0 font-normal">
        <button
          type="button"
          id="kopf-{uid}-{item.id}"
          aria-expanded={on}
          aria-controls="teil-{uid}-{item.id}"
          disabled={item.disabled}
          title={item.disabled ? item.reason : undefined}
          onclick={() => toggle(item.id)}
          class="ki-taste ki-fokus group/kopf flex min-h-ki-griff w-full cursor-pointer items-center gap-3 rounded-ki-2 border-b border-ki-papier-linie px-2 py-2 text-start hover:bg-ki-papier-tief"
        >
          <Icon name="chevron-right" class={['shrink-0 text-ki-icon-klein text-ki-tinte-leise transition-transform duration-150 group-focus-visible/kopf:text-ki-auf-messing motion-reduce:transition-none', on && 'rotate-90']} />
          <span class={['min-w-0 flex-1 ki-titelschrift text-ki-titel-3', WEIGHTS[weight]]}>{item.title}</span>
          {#if item.count}<span class="ki-etikett whitespace-nowrap group-focus-visible/kopf:text-ki-auf-messing">{item.count}</span>{/if}
          {#if item.disabled && item.reason}<span class="inline-flex items-center gap-1.5 font-ki-text text-ki-klein text-ki-tinte-leise"><Icon name="lock" />{item.reason}</span>{/if}
        </button>
      </svelte:element>
      <div id="teil-{uid}-{item.id}" role="region" aria-labelledby="kopf-{uid}-{item.id}" hidden={!on} class="min-w-0 px-2 pt-3 pb-4 pl-8">
        {@render content(item)}
      </div>
    </div>
  {/each}
</div>
