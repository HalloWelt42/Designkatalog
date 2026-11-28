<script>
  // Mail im Stil der Werkbank (Vorgabe 5.2): Fensterrahmen, Menüleiste mit allen Befehlen und Kürzeln, Werkzeugleiste
  // mit Suche und Verfassen, links die Tafel Postfächer, in der Mitte die Nachrichtenliste mit Kontextmenü, rechts der
  // Lesebereich, beide mit Teilern; Verfassen als Dialog, unten die Statuszeile mit Abruf und Verbindungen.
  // Die Seite rollt nie, nur Listen und Tafeln rollen.
  // Ansichten über ?seite=postfach&id=<postfach>, ?seite=nachricht&id=<nachricht>, ?seite=verfassen; ohne Parameter der Eingang.
  import { untrack } from 'svelte';
  import { DemoKit } from '@designkatalog/demo-kit';
  import { registry } from '@designkatalog/atelier/registry';
  import {
    WindowFrame,
    MenuBar,
    ContextMenu,
    SheetDialog,
    StatusBar,
    StatusItem,
    StatusDot,
    Splitter,
    Icon,
    Button,
    Dialog,
    ShortcutList,
    ToastStack,
    EmptyState,
    STATUS_VALUE,
  } from '@designkatalog/atelier';
  import design from '../../../design.json';
  import own from '../elements.json';
  import { route, startRouter } from './lib/router.svelte.js';
  import { Mail, nachrichten } from './lib/zustand.svelte.js';
  import { befehleFuer, MENUES, KONTEXT_NACHRICHT, KONTEXT_LISTE } from './lib/kommandos.js';
  import { menue, kuerzelGruppen } from './lib/befehle.js';
  import { remPx } from './lib/darstellung.svelte.js';
  import { zeitLang } from './data.js';
  import Werkzeugleiste from './parts/Werkzeugleiste.svelte';
  import Postfaecher from './parts/Postfaecher.svelte';
  import Nachrichtenliste from './parts/Nachrichtenliste.svelte';
  import Leser from './parts/Leser.svelte';
  import Verfassen from './parts/Verfassen.svelte';
  import Abruf from './parts/Abruf.svelte';

  const elements = [...registry.elements, ...own.elements.map((e) => ({ ...e, group: 'pages', demo: 'mail' }))];

  const z = new Mail();
  const befehle = befehleFuer(z);
  const p = z.post;

  $effect(() => startRouter());
  $effect(() => {
    const r = { page: route.page, id: route.id };
    untrack(() => z.zeige(r));
  });
  $effect(() => {
    const n = p.ungelesen('alle');
    document.title = `${z.ordner?.name ?? 'Mail'}${n ? ` (${n})` : ''} · Atelier`;
  });

  const menus = $derived(MENUES.map((m) => ({ label: m.label, items: menue(m.eintraege, befehle) })));

  /** Kontextmenü: auf einer Nachricht deren Befehle (sie wird gewählt), auf freier Fläche die der Liste */
  function kontext(/** @type {MouseEvent | KeyboardEvent} */ event) {
    const ziel = /** @type {HTMLElement | null} */ (/** @type {HTMLElement} */ (event.target)?.closest?.('[data-auswahl-id]'));
    const id = ziel?.dataset.auswahlId;
    if (id && !z.auswahl.includes(id)) z.auswahl = [id];
    if (!id) return menue(KONTEXT_LISTE, befehle);
    const kopf = z.auswahl.length === 1 ? (z.gewaehlt[0]?.betreff ?? '') : `${nachrichten(z.auswahl.length)} gewählt`;
    return menue([{ kopf }, ...KONTEXT_NACHRICHT], befehle);
  }

  /** Gesperrter Befehl über sein Kürzel: der Grund steht in der Statuszeile @param {string} _menu @param {any} entry */
  function gesperrt(_menu, entry) {
    z.hinweis = `${entry.label}: ${entry.reason}`;
  }

  const BREITE = { post: { vorgabe: 14, min: 11, max: 22 }, liste: { vorgabe: 25, min: 18, max: 40 } };
  const px = (/** @type {number} */ rem) => Math.round(rem * remPx());

  const rueckfrage = $derived.by(() => {
    const r = z.rueckfrage;
    if (!r) return null;
    const ids = r.art === 'loeschen' ? r.ids : p.in(`${r.konto}-papierkorb`).map((m) => m.id);
    const liste = ids.map((id) => p.get(id)).filter((m) => !!m);
    const konto = p.konten.find((k) => k.id === (r.art === 'leeren' ? r.konto : p.kontoVon(liste[0])))?.name;
    return {
      title: r.art === 'leeren' ? `Papierkorb ${konto} leeren?` : `${nachrichten(liste.length)} endgültig löschen?`,
      message: `${nachrichten(liste.length)} ${liste.length === 1 ? 'wird' : 'werden'} endgültig entfernt, samt Anhängen. Das lässt sich nicht rückgängig machen.`,
      items: liste.map((m) => ({ key: m.id, label: m.betreff, path: `${konto}/Papierkorb/${m.von.name}, ${zeitLang(m.zeit)}`, icon: 'envelope' })),
    };
  });

  const kuerzel = $derived(kuerzelGruppen(MENUES, befehle));
  const gewaehltUngelesen = $derived(z.gewaehlt.filter((m) => !m.gelesen).length);
</script>

<DemoKit
  title="{design.name} · Mail"
  version="v{design.version}-{design.id}"
  catalogHref="../../../{design.bereich ?? 'web'}/{design.slug}/"
  viewerHref="../../../ansicht/{design.slug}/mail/"
  darkClass={design.darkClass}
  {elements}
/>

<div data-el="atelier/mail-frame" class={['h-dvh overflow-hidden bg-at-feld text-at-basis text-at-text', !z.maximiert && 'p-[calc(1.5rem*var(--at-faktor))]']}>
  {#if z.fenster === 'offen'}
    <WindowFrame
      title="{z.ordner?.name}{z.ordner?.konto ? ` - ${p.konten.find((k) => k.id === z.ordner?.konto)?.name}` : ''}"
      app="Mail"
      appIcon="envelope"
      bind:maximized={z.maximiert}
      onminimize={() => (z.fenster = 'minimiert')}
      onclose={() => (z.fenster = 'geschlossen')}
      class={['h-full', !z.maximiert && 'shadow-at-dialog']}
    >
      <MenuBar {menus} shortcuts onselect={(_, entry) => befehle.get(entry.id)?.run()} onblocked={gesperrt} label="Menüleiste der Mail">
        {#snippet end()}
          <span class="inline-flex items-center gap-at-l5 whitespace-nowrap text-at-text-2" title="Ungelesen in allen Eingängen">
            <Icon name="inbox" class="text-at-text-3" /><span class="font-at-zahl text-at-text">{p.ungelesen('alle')}</span> ungelesen
          </span>
        {/snippet}
      </MenuBar>
      <Werkzeugleiste {z} {befehle} />
      <div class="flex min-h-0 flex-1">
        {#if z.zeigePostfaecher}
          <div id="mail-postfaecher" class="flex min-h-0 flex-none" style="width: {z.postBreite}rem">
            <Postfaecher {z} {befehle} />
          </div>
          <Splitter
            label="Breite der Postfächer"
            controls="mail-postfaecher"
            bind:size={() => px(z.postBreite), (v) => (z.postBreite = v / remPx())}
            min={px(BREITE.post.min)}
            max={px(BREITE.post.max)}
            vorgabe={px(BREITE.post.vorgabe)}
          />
        {/if}
        <main class="relative flex min-w-0 flex-1" aria-label="Nachrichten">
          <div id="mail-liste" class={['flex min-h-0 min-w-0', z.zeigeLesen ? 'flex-none' : 'flex-1']} style={z.zeigeLesen ? `width: ${z.listeBreite}rem` : undefined}>
            <ContextMenu items={kontext} label="Nachrichtenliste" onselect={(e) => befehle.get(e.id)?.run()} class="flex min-h-0 min-w-0 flex-1">
              <Nachrichtenliste {z} />
            </ContextMenu>
          </div>
          {#if z.zeigeLesen}
            <Splitter
              label="Breite der Liste"
              controls="mail-liste"
              bind:size={() => px(z.listeBreite), (v) => (z.listeBreite = v / remPx())}
              min={px(BREITE.liste.min)}
              max={px(BREITE.liste.max)}
              vorgabe={px(BREITE.liste.vorgabe)}
            />
            <Leser {z} {befehle} />
          {/if}
          {#if rueckfrage}
            <SheetDialog
              open
              title={rueckfrage.title}
              message={rueckfrage.message}
              items={rueckfrage.items}
              confirmLabel="Endgültig löschen"
              tone="danger"
              oncancel={() => (z.rueckfrage = null)}
              onconfirm={() => z.bestaetige()}
            />
          {/if}
        </main>
      </div>
      <StatusBar label="Statuszeile der Mail" message={z.hinweis} onmessageend={() => (z.hinweis = '')}>
        <StatusItem icon={z.ordner?.icon ?? 'inbox'}>
          <span class={STATUS_VALUE}>{nachrichten(z.liste.length)}</span>{#if z.suche.trim() || z.filter !== 'alle'}<span>gefiltert</span>{/if}
        </StatusItem>
        <StatusItem prio="mittel"><span class={STATUS_VALUE}>{p.ungelesen(z.postfach).toLocaleString('de-DE')}</span> ungelesen</StatusItem>
        {#if z.auswahl.length > 1}
          <StatusItem><span class={STATUS_VALUE}>{z.auswahl.length.toLocaleString('de-DE')}</span> gewählt{#if gewaehltUngelesen}, davon <span class={STATUS_VALUE}>{gewaehltUngelesen}</span> ungelesen{/if}</StatusItem>
        {/if}
        <Abruf {z} />
        {#snippet end()}
          <StatusItem>
            {#each p.konten as k (k.id)}<StatusDot tone={k.zustand}>{k.name}</StatusDot>{/each}
          </StatusItem>
        {/snippet}
      </StatusBar>
    </WindowFrame>
  {:else}
    <div class="grid h-full place-items-center">
      <EmptyState
        icon={z.fenster === 'minimiert' ? 'window-minimize' : 'envelope'}
        iconVariant="regular"
        title={z.fenster === 'minimiert' ? 'Mail minimiert' : 'Mail geschlossen'}
        text={z.fenster === 'minimiert' ? 'Das Fenster wartet im Hintergrund; neue Post kommt weiter an.' : 'Postfächer und Auswahl bleiben bis zum Neuladen erhalten.'}
      >
        {#snippet action()}
          <Button variant="primary" icon="window-maximize" iconVariant="regular" onclick={() => (z.fenster = 'offen')}>Fenster öffnen</Button>
        {/snippet}
      </EmptyState>
    </div>
  {/if}
</div>

<Verfassen {z} />

<Dialog open={z.dialog === 'kuerzel'} title="Tastenkürzel" size="kuerzel" onclose={() => (z.dialog = null)}>
  <ShortcutList groups={kuerzel} />
</Dialog>

<Dialog open={z.dialog === 'ueber'} title="Über die Mail" size="rueckfrage" onclose={() => (z.dialog = null)}>
  <div class="grid gap-at-l6">
    <p class="flex items-center gap-at-l6 font-semibold"><Icon name="envelope" class="text-at-akzent" />Mail im Design {design.name}</p>
    <p class="text-at-text-2">Fassung <span class="font-at-zahl">{design.version}</span>. Konten, Absender und Nachrichten sind erfunden; nichts verlässt diese Seite.</p>
  </div>
  {#snippet footer()}
    <Button variant="primary" onclick={() => (z.dialog = null)}>Fertig</Button>
  {/snippet}
</Dialog>

<ToastStack items={z.meldungen} ondismiss={(id) => z.verwerfe(id)}>
  {#snippet action(item)}
    {@const m = /** @type {import('./lib/zustand.svelte.js').Meldung} */ (item)}
    {#if m.aktion === 'rueckgaengig' && p.rueck.length}
      <Button
        size="sm"
        icon="rotate-left"
        onclick={() => {
          z.rueckgaengig();
          z.verwerfe(m.id);
        }}>Rückgängig</Button
      >
    {:else if m.aktion === 'wiederherstellen' && z.verworfen}
      <Button
        size="sm"
        icon="pen-to-square"
        iconVariant="regular"
        onclick={() => {
          z.wiederherstellen();
          z.verwerfe(m.id);
        }}>Wiederherstellen</Button
      >
    {/if}
  {/snippet}
</ToastStack>
