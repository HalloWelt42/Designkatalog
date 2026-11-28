<script>
  // atelier/mail-toolbar - Werkzeugleiste der Mail (Vorgabe 5.2, B4): Abrufen (dreht, solange der Abruf läuft),
  // Antworten, Allen antworten, Weiterleiten, Archivieren, Löschen, Markieren und Gelesen als Symbolknöpfe mit
  // Sperrgrund, Verschieben als Knopfmenü, die Suche im Postfach mit Trefferzahl und rechts der Hauptknopf Verfassen.
  // Bricht bei großer Schrift um, Pfeiltasten wandern durch die Knöpfe.
  import { Toolbar, IconButton, Button, MenuButton, SearchInput, Divider } from '@designkatalog/atelier';
  import { menue } from '../lib/befehle.js';
  import { VERSCHIEBEN } from '../lib/kommandos.js';

  /** @type {{ z: import('../lib/zustand.svelte.js').Mail, befehle: Map<string, import('../lib/befehle.js').Befehl> }} */
  let { z, befehle } = $props();

  /** @param {string} id */
  function knopf(id) {
    const b = /** @type {import('../lib/befehle.js').Befehl} */ (befehle.get(id));
    const bereit = b.bereit?.() ?? true;
    return { disabled: bereit !== true, reason: bereit === true ? undefined : bereit, onclick: () => b.run(), shortcut: b.shortcut };
  }
  const name = (/** @type {string} */ id) => {
    const b = befehle.get(id);
    return typeof b?.label === 'function' ? b.label() : (b?.label ?? id);
  };

  const verschieben = $derived(menue(VERSCHIEBEN.items, befehle));
  const allesMarkiert = $derived(z.gewaehlt.length > 0 && z.gewaehlt.every((m) => m.markiert));
  const allesGelesen = $derived(z.gewaehlt.length > 0 && z.gewaehlt.every((m) => m.gelesen));
  const loeschen = $derived(knopf('loeschen'));
</script>

<Toolbar data-el="atelier/mail-toolbar" label="Werkzeugleiste der Mail">
  <span class="inline-flex flex-none items-center gap-at-l1">
    <IconButton label="Post abrufen" icon="rotate" loading={z.abruf} {...knopf('abrufen')} />
  </span>
  <Divider orientation="vertical" class="mx-0" />
  <span class="inline-flex flex-none items-center gap-at-l1">
    <IconButton label="Antworten" icon="reply" {...knopf('antworten')} />
    <IconButton label="Allen antworten" icon="reply-all" {...knopf('allen')} />
    <IconButton label="Weiterleiten" icon="share" {...knopf('weiterleiten')} />
  </span>
  <Divider orientation="vertical" class="mx-0" />
  <span class="inline-flex flex-none items-center gap-at-l1">
    <IconButton label="Archivieren" icon="box-archive" {...knopf('archivieren')} />
    <IconButton label={name('loeschen')} icon="trash-can" iconVariant="regular" {...loeschen} />
    <MenuButton label="Verschieben nach" icon="folder-tree" iconOnly items={verschieben} disabled={!z.auswahl.length} reason="Erst eine Nachricht wählen" onselect={(e) => befehle.get(e.id)?.run()} />
  </span>
  <Divider orientation="vertical" class="mx-0" />
  <span class="inline-flex flex-none items-center gap-at-l1">
    <IconButton label={name('markieren')} icon="flag" pressed={allesMarkiert} {...knopf('markieren')} />
    <IconButton label={name('gelesen')} icon={allesGelesen ? 'envelope' : 'envelope-open'} iconVariant="regular" {...knopf('gelesen')} />
  </span>
  <span class="ml-auto inline-flex min-w-0 flex-wrap items-center gap-at-l8">
    <SearchInput
      id="mail-suche"
      bind:value={() => z.suche, (v) => z.setzeSuche(v)}
      label="In {z.ordner?.name ?? 'Postfach'} suchen"
      placeholder="In {z.ordner?.name ?? 'Postfach'} suchen"
      size="md"
      width="b200"
      shortcut="⌘F"
      count={z.suche.trim() ? z.liste.length : undefined}
    />
    <Button variant="primary" icon="pen-to-square" iconVariant="regular" {...knopf('neu')}>Verfassen</Button>
  </span>
</Toolbar>
