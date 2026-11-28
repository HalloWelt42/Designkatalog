<script>
  // kiste/docs-layout - Dokuseite (Abschnitt 4: Hilfefenster .r-hilfefenster-raster und Hilfe-Vollblatt h46): die Hülle
  // aus navigation (kiste/app-shell) mit der Seitenleiste (navigation/sidebar, oder eigener Inhalt über das Snippet
  // sidebar), in der Mittelspalte das Inhaltsverzeichnis (navigation/toc, current bindbar) und im Inhalt der
  // Seitenkopf mit Pfad (navigation/page-header, navigation/breadcrumb) und der Langtext (content/prose, höchstens
  // 68 Zeichen breit) unter einer Überzeile. Am Tablet liegt das Verzeichnis in der Schublade von links (Knopf mit Listensymbol
  // vor dem Seitenkopf), am Telefon stehen Titel und Verzeichnis als Fläche über dem
  // Text, der kurze Titel im Kopf erscheint erst beim Rollen. form und preview gibt die Hülle weiter.
  import AppShell from '../navigation/AppShell.svelte';
  import Sidebar from '../navigation/Sidebar.svelte';
  import Toc from '../navigation/Toc.svelte';
  import PageHeader from '../navigation/PageHeader.svelte';
  import Breadcrumb from '../navigation/Breadcrumb.svelte';
  import PhoneHeader from '../navigation/PhoneHeader.svelte';
  import Eyebrow from '../content/Eyebrow.svelte';
  import Prose from '../content/Prose.svelte';
  import Heading from '../content/Heading.svelte';
  import Panel from '../display/Panel.svelte';

  /**
   * @typedef {{ id: string, label: string, level?: number, href?: string }} Entry
   * @type {{
   *   title: string, eyebrow?: string, toc: Entry[], current?: string, tocTitle?: string,
   *   crumbs?: { id: string, label: string, href?: string }[], nav?: any[], navValue?: string,
   *   form?: 'auto' | 'rechner' | 'tablet' | 'handy', preview?: boolean, tocOpen?: boolean, version?: string,
   *   class?: string, sidebar?: import('svelte').Snippet<[any]>, actions?: import('svelte').Snippet,
   *   children: import('svelte').Snippet
   * }}
   */
  let {
    title,
    eyebrow,
    toc,
    current = $bindable(toc[0]?.id),
    tocTitle = 'Inhalt',
    crumbs = [],
    nav = [],
    navValue = $bindable(),
    form = 'auto',
    preview = false,
    tocOpen = $bindable(false),
    version,
    class: className = '',
    sidebar: sidebarContent,
    actions: headerActions,
    children: body,
  } = $props();
</script>

{#snippet path()}<Breadcrumb items={crumbs} />{/snippet}

<div data-el="kiste/docs-layout" class={['h-full min-h-0 min-w-0', className]}>
  <AppShell {form} {preview} label={title} treeLabel={tocTitle} treeIcon="list" bind:treeOpen={tocOpen}>
    {#snippet sidebar(ctx)}
      {#if sidebarContent}{@render sidebarContent(ctx)}{:else}
        <Sidebar items={nav} bind:value={navValue} form={ctx.form === 'tablet' ? 'tablet' : 'rechner'} collapsed={ctx.collapsed} {version} />
      {/if}
    {/snippet}
    {#snippet middleHead()}
      <Eyebrow as="h2" class="font-normal tracking-[0.14em]">{tocTitle}</Eyebrow>
    {/snippet}
    {#snippet middle(ctx)}
      <Toc items={toc} bind:value={current} title="" label={tocTitle} onselect={() => (ctx.form === 'tablet' ? (tocOpen = false) : undefined)} />
    {/snippet}
    {#snippet header(ctx)}
      {#if ctx.form === 'handy'}
        <PhoneHeader {title} scrolled={ctx.scrolled} />
      {:else}
        <PageHeader {title} actions={headerActions} crumbs={crumbs.length ? path : undefined} />
      {/if}
    {/snippet}
    {#snippet children(ctx)}
      {#if ctx.form === 'handy'}
        <Heading level={1}>{title}</Heading>
        <div><Panel title={tocTitle} as="nav"><Toc items={toc} bind:value={current} title="" label={tocTitle} /></Panel></div>
      {/if}
      <article class="grid min-w-0 content-start gap-3">
        {#if eyebrow}<Eyebrow tone="messing">{eyebrow}</Eyebrow>{/if}
        <Prose>{@render body()}</Prose>
      </article>
    {/snippet}
  </AppShell>
</div>
