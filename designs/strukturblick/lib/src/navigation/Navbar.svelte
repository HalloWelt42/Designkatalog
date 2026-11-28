<script>
  // strukturblick/navbar - Kopfleiste der Schale (Vorgabe B2): Marke mit Akzentsymbol, Dokumentreiter, rechts die
  // Werkzeuge (Rückgängig, Verlauf, Befehlsfeld, Einstellungen). Erhaben auf der Leistenfläche, wirft als einzige
  // Leiste einen Schatten auf den Hauptbereich. Ist der Container "kopf": der Markenname steht, solange Platz ist,
  // und verschwindet erst unter 30rem (nur Symbol); Verlauf und Befehlsfeld schalten über eigene Breiten.
  import Icon from '../foundations/Icon.svelte';
  import { BAR_HEAD } from './classes.js';

  /**
   * @type {{
   *   brand?: string, brandIcon?: string, brandHref?: string, label?: string,
   *   tabs?: import('svelte').Snippet, actions?: import('svelte').Snippet, class?: string
   * }}
   */
  let { brand = 'Strukturblick', brandIcon = 'sitemap', brandHref, label = 'Kopfleiste', tabs, actions, class: className = '' } = $props();
</script>

<header data-el="strukturblick/navbar" aria-label={label} class={['@container/kopf min-w-0', BAR_HEAD, className]}>
  <div class="flex h-(--sb-kopf-hoehe) min-w-0 items-center gap-3 px-3">
    <svelte:element
      this={brandHref ? 'a' : 'div'}
      href={brandHref}
      class="flex shrink-0 items-center gap-2 text-sb-titel font-semibold whitespace-nowrap text-sb-text-1 no-underline sb-fokus"
    >
      <Icon name={brandIcon} class="text-sb-akzent" />
      <span class="@max-[30rem]/kopf:sb-nur-vorleser">{brand}</span>
    </svelte:element>
    {#if tabs}
      <div class="flex min-w-0 flex-1 self-stretch">{@render tabs()}</div>
    {/if}
    {#if actions}
      <div class="ml-auto flex shrink-0 items-center gap-2">{@render actions()}</div>
    {/if}
  </div>
</header>
