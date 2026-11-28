<script>
  // Tafel "Konsole": Befehlszeilen mit Eingabe unten. Bekannte Befehle: hilfe, dateien, zeilen <datei>, pruefen,
  // bauen, zeit, leeren. Pfeil hoch und runter holen frühere Eingaben. Nichts verlässt die Seite.
  import { TextInput, Icon } from '@designkatalog/atelier';

  /** @type {{ zeilen: { text: string, art: 'ein' | 'aus' | 'fehler' }[], onbefehl: (text: string) => void }} */
  let { zeilen, onbefehl } = $props();

  let eingabe = $state('');
  let frueher = $state(/** @type {string[]} */ ([]));
  let stelle = $state(-1);
  /** @type {HTMLElement} */
  let liste;

  $effect(() => {
    zeilen.length;
    queueMicrotask(() => liste && (liste.scrollTop = liste.scrollHeight));
  });

  /** @param {KeyboardEvent} e */
  function taste(e) {
    if (e.key === 'Enter' && eingabe.trim()) {
      e.preventDefault();
      frueher = [eingabe, ...frueher].slice(0, 30);
      stelle = -1;
      onbefehl(eingabe.trim());
      eingabe = '';
    } else if (e.key === 'ArrowUp' && frueher.length) {
      e.preventDefault();
      stelle = Math.min(frueher.length - 1, stelle + 1);
      eingabe = frueher[stelle];
    } else if (e.key === 'ArrowDown' && stelle >= 0) {
      e.preventDefault();
      stelle -= 1;
      eingabe = stelle >= 0 ? frueher[stelle] : '';
    }
  }
</script>

<div data-el="atelier/code-konsole" class="flex min-h-0 flex-1 flex-col bg-at-ed-grund">
  <div bind:this={liste} class="min-h-0 flex-1 overflow-auto px-at-l8 py-at-l4 font-at-code text-at-einheit leading-[1.6]" role="log" aria-label="Verlauf der Konsole">
    {#each zeilen as z, i (i)}
      <div class={['whitespace-pre-wrap', z.art === 'ein' ? 'text-at-ed-text' : z.art === 'fehler' ? 'text-at-gefahr' : 'text-at-text-2']}>{#if z.art === 'ein'}<span class="text-at-akzent">›</span> {/if}{z.text}</div>
    {/each}
  </div>
  <div class="flex flex-none items-center gap-at-l6 px-at-l8 py-at-l3 shadow-[inset_0_1px_0_var(--at-rand)]">
    <Icon name="angle-right" class="text-at-akzent" />
    <TextInput bind:value={eingabe} size="sm" label="Befehl" placeholder="Befehl eingeben, etwa hilfe" onkeydown={taste} class="font-at-code" />
  </div>
</div>
