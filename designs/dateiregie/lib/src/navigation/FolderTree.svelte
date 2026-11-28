<script>
  // dateiregie/folder-tree - Ordnerbaum (Vorgabe B5): der Weg vom Stammordner zum geöffneten Ordner, ein Eintrag je
  // Ebene mit offenem Ordnersymbol, darunter die Unterordner des geöffneten Ordners mit geschlossenem Symbol.
  // Der geöffnete Ordner ist hinterlegt (aria-current="page"), trägt rechts fa-rotate-right und liest bei Klick neu
  // (onreload); ein Klick auf einen Elternteil oder Unterordner wechselt dorthin (onopen). Damit dient der Weg
  // zugleich als Pfad. Gesperrt (disabled, etwa während einer Arbeit) bleibt der aktuelle Eintrag voll deckend.
  // Die Unterordnerliste rollt ab 15rem für sich, im Band der Seitenleiste ab 5rem.
  import NavItem from './NavItem.svelte';
  import { SUBFOLDERS } from './classes.js';

  /**
   * @typedef {{ id: string, name: string }} Folder
   * @type {{
   *   path: Folder[], subfolders?: Folder[], onopen?: (id: string) => void, onreload?: () => void,
   *   disabled?: boolean, size?: 'md' | 'lg', label?: string, emptyText?: string, class?: string
   * }}
   */
  let {
    path,
    subfolders = [],
    onopen,
    onreload,
    disabled = false,
    size = 'md',
    label = 'Ordner',
    emptyText = 'Keine Unterordner',
    class: className = '',
  } = $props();

  const last = $derived(path.length - 1);
</script>

<nav data-el="dateiregie/folder-tree" aria-label={label} class={['grid min-w-0 gap-0.5', className]}>
  {#each path as folder, i (folder.id)}
    <NavItem
      label={folder.name}
      icon="folder-open"
      level={i}
      {size}
      current={i === last ? 'page' : false}
      trailingIcon={i === last ? 'rotate-right' : undefined}
      title={i === last ? 'Ordner neu lesen' : `In ${folder.name} wechseln`}
      {disabled}
      onclick={() => (i === last ? onreload?.() : onopen?.(folder.id))}
    />
  {/each}
  <div class={SUBFOLDERS}>
    {#each subfolders as folder (folder.id)}
      <NavItem
        label={folder.name}
        icon="folder"
        level={path.length}
        {size}
        title={`In ${folder.name} wechseln`}
        {disabled}
        onclick={() => onopen?.(folder.id)}
      />
    {:else}
      <p class="py-1.5 pr-2 pl-[calc(var(--dr-a2)+var(--dr-ebene)*0.85rem+2rem)] text-dr-marke text-dr-text-3" style:--dr-ebene={path.length}>
        {emptyText}
      </p>
    {/each}
  </div>
</nav>
