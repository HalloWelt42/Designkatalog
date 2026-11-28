<script>
  // dateiregie/docs-layout - Dokuseite (Abschnitt 4, ergänzt): die Schale (B1) mit der Kopfleiste (Navbar, oder eigener
  // Kopf über das Snippet header), dem Inhaltsverzeichnis (navigation/toc) in der Seitenleiste und dem Langtext
  // (content/prose) in der Arbeitsfläche: Überzeile, Seitentitel 20 px 700, darunter der Text höchstens 68 Zeichen
  // breit. Der aktuelle Abschnitt ist im Verzeichnis hinterlegt (current bindbar). Unter 60rem Breite liegt das
  // Verzeichnis als Band oben wie die Seitenleiste der App. Unten wahlweise die Statuszeile (Snippet status).
  import AppShell from './AppShell.svelte';
  import Navbar from '../navigation/Navbar.svelte';
  import Sidebar from '../navigation/Sidebar.svelte';
  import SidebarSection from '../navigation/SidebarSection.svelte';
  import Toc from '../navigation/Toc.svelte';
  import Eyebrow from '../content/Eyebrow.svelte';
  import Heading from '../content/Heading.svelte';
  import Prose from '../content/Prose.svelte';

  /**
   * @typedef {{ id: string, label: string, href: string, level?: number }} Entry
   * @type {{ name: string, title: string, eyebrow?: string, toc: Entry[], current?: string, tocLabel?: string,
   *   layout?: 'auto' | 'column' | 'band', class?: string, header?: import('svelte').Snippet,
   *   aside?: import('svelte').Snippet, status?: import('svelte').Snippet, children: import('svelte').Snippet }}
   */
  let { name, title, eyebrow, toc, current = $bindable(toc[0]?.id), tocLabel = 'Inhalt', layout = 'auto', class: className = '', header, aside, status, children } = $props();
</script>

{#snippet kopf()}
  {#if header}{@render header()}{:else}<Navbar {name} />{/if}
{/snippet}

<div data-el="dateiregie/docs-layout" class={['h-full min-h-0 min-w-0', className]}>
  <AppShell {layout} label="Dokumentation" header={kopf} {status}>
    {#snippet sidebar(band)}
      <Sidebar layout={band ? 'band' : 'column'} label="Inhaltsverzeichnis">
        <SidebarSection label={tocLabel}><Toc items={toc} bind:current label={tocLabel} /></SidebarSection>
        {@render aside?.()}
      </Sidebar>
    {/snippet}
    <article class="grid min-w-0 content-start gap-3 pb-4">
      <div class="grid gap-1">
        {#if eyebrow}<Eyebrow>{eyebrow}</Eyebrow>{/if}
        <Heading level={1} class="dr-umbruch">{title}</Heading>
      </div>
      <Prose>{@render children()}</Prose>
    </article>
  </AppShell>
</div>
