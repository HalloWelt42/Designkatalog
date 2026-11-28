<script>
  // Kleine Kachel in der Leiste der Startseite: Gesamtbild verkleinert und Name; gewählt mit Akzentrahmen.
  import { prefs, isDark } from '@designkatalog/demo-kit';

  /** @type {{ design: any, selected: boolean, onselect: () => void }} */
  let { design, selected, onselect } = $props();

  // Bild passend zum Erscheinungsbild des Katalogs
  const image = $derived.by(() => {
    void prefs.theme;
    const mode = isDark() ? 'dark' : 'light';
    return design.previewImages?.[mode] ?? design.previewImages?.dark ?? design.previewImages?.light;
  });
</script>

<button
  type="button"
  class="thumb"
  class:selected
  role="radio"
  aria-checked={selected}
  tabindex={selected ? 0 : -1}
  data-slug={design.slug}
  onclick={onselect}
>
  {#if image}
    <img src="./{image}" alt="" loading="lazy" width="1600" height="833" />
  {:else}
    <span class="palette" aria-hidden="true">
      {#each design.palette as color (color.name)}<span style:background={color.value}></span>{/each}
    </span>
  {/if}
  <span class="name">{design.name}</span>
</button>

<style>
  .thumb {
    display: grid;
    gap: 0.35rem;
    padding: 0.4rem 0.4rem 0.5rem;
    border: 2px solid transparent;
    border-radius: var(--radius);
    background: var(--surface-2);
    color: inherit;
    font: inherit;
    text-align: left;
    cursor: pointer;
  }
  .thumb:hover {
    border-color: var(--line);
  }
  .thumb.selected {
    border-color: var(--accent);
  }
  img {
    display: block;
    width: 100%;
    height: auto;
  }
  .palette {
    display: flex;
    aspect-ratio: 1600 / 833;
    overflow: hidden;
    border-radius: calc(var(--radius) - 2px);
  }
  .palette span {
    flex: 1;
  }
  .name {
    padding: 0 0.2rem;
    font-weight: 600;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
</style>
