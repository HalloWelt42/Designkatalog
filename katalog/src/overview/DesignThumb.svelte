<script>
  // Kleine Kachel in der Leiste der Startseite: Gerätebühne verkleinert (live) und Name; gewählt mit Akzentrahmen.
  import DeviceStage from '../shared/DeviceStage.svelte';
  import { demoAdresse } from '../shared/adressen.js';
  import { geraeteVon } from '../shared/bereich.js';

  /** @type {{ design: any, selected: boolean, onselect: () => void }} */
  let { design, selected, onselect } = $props();

  const demo = $derived(design.demos.find((d) => d.slug === design.preview) ?? design.demos[0]);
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
  {#if demo}
    <span class="mini"><DeviceStage src={demoAdresse(demo)} geraete={geraeteVon(design)} title={design.name} lazy /></span>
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
  .thumb:hover,
  .thumb:focus-visible {
    background: var(--line);
  }
  /* gewählt: gefüllt wie die gewählte Taste der Kopfleiste, kein Rahmen */
  .thumb.selected {
    background: var(--accent);
    color: var(--accent-fg);
  }
  .mini {
    display: block;
    aspect-ratio: 2400 / 1250;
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
