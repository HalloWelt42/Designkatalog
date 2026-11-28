<script>
  import {
    MenuList,
    MenuButton,
    Dialog,
    Drawer,
    Tooltip,
    Popover,
    Tabs,
    Button,
    IconButton,
    NumberField,
    FormRow,
    TextInput,
    Select,
    Checkbox,
    Alert,
    Icon,
    HEADLINE,
    DIALOG_SPLIT,
  } from '@designkatalog/atelier';
  import { Bild } from '@designkatalog/demo-kit';
  import { bildFuer } from '@designkatalog/demo-content';
  import Specimen from '../Specimen.svelte';

  const caption = 'text-at-status text-at-text-3';

  // ---------- Aufklappmenü: Menü Ansicht mit Haken, Kopfzeile, Untermenü, Sperre und Darstellung ----------
  let lineale = $state(true);
  let raster = $state(false);
  let hilfslinien = $state(true);
  let schlau = $state(true);
  let einrasten = $state(true);
  let thema = $state('system');
  const THEMEN = { hell: 'Hell', dunkel: 'Dunkel', system: 'System' };
  let gewaehlt = $state('');
  const ansicht = $derived([
    { id: 'gross', label: 'Vergrößern', icon: 'magnifying-glass-plus', shortcut: '⌘+' },
    { id: 'klein', label: 'Verkleinern', icon: 'magnifying-glass-minus', shortcut: '⌘-' },
    { id: 'ganz', label: 'Ganzes Bild', icon: 'expand', shortcut: '⌘0' },
    { type: 'separator' },
    { id: 'lineale', label: 'Lineale', checked: lineale, shortcut: '⌘R' },
    { id: 'raster', label: 'Raster', checked: raster, shortcut: "⌘'" },
    { id: 'hilfslinien', label: 'Hilfslinien', checked: hilfslinien, shortcut: '⌘;' },
    { id: 'schlau', label: 'Intelligente Hilfslinien', checked: schlau, shortcut: '⌘U' },
    { type: 'separator' },
    { type: 'header', label: 'Einrasten an' },
    { id: 'einrasten', label: 'Einrasten', checked: einrasten, shortcut: '⇧⌘;' },
    {
      id: 'neu',
      label: 'Hilfslinien',
      icon: 'grip-lines',
      items: [
        { id: 'neue-linie', label: 'Neue Hilfslinie …', icon: 'grip-lines' },
        { id: 'aus-raster', label: 'Hilfslinien aus Spalten und Zeilen …', icon: 'table-columns' },
        { id: 'sperren', label: 'Hilfslinien sperren', shortcut: '⌥⌘;' },
        { id: 'loeschen', label: 'Hilfslinien löschen', icon: 'eraser', disabled: true, reason: 'Es gibt noch keine Hilfslinien' },
      ],
    },
    { id: 'pixel', label: 'Pixelraster ab 600 %', disabled: true, reason: 'Erst über 600 % vergrößern' },
    { type: 'separator' },
    { type: 'header', label: 'Darstellung' },
    { id: 'thema-hell', label: 'Hell', radio: true, checked: thema === 'hell' },
    { id: 'thema-dunkel', label: 'Dunkel', radio: true, checked: thema === 'dunkel' },
    { id: 'thema-system', label: 'System', radio: true, checked: thema === 'system' },
    { id: 'schrift-gross', label: 'Schrift größer', shortcut: '⌥⌘+' },
    { id: 'schrift-klein', label: 'Schrift kleiner', shortcut: '⌥⌘-' },
  ]);
  /** @param {any} entry */
  function waehleAnsicht(entry) {
    gewaehlt = entry.label;
    if (entry.id === 'lineale') lineale = !lineale;
    if (entry.id === 'raster') raster = !raster;
    if (entry.id === 'hilfslinien') hilfslinien = !hilfslinien;
    if (entry.id === 'schlau') schlau = !schlau;
    if (entry.id === 'einrasten') einrasten = !einrasten;
    if (entry.id?.startsWith('thema-')) thema = entry.id.slice(6);
  }

  // ---------- Untermenüs am Fensterrand: weichen nach links und oben aus, sonst rollen sie ----------
  const THEMEN_P = ['Titelbild', 'Plakat', 'Grafik', 'Fassade', 'Logo', 'Banner', 'Karte', 'Schaubild'];
  const ORTE_P = ['Herbstmarkt', 'Offline-Wissen', 'Speicherpreise', 'Nordseite', 'Wintermarkt', 'Jahresbericht'];
  const alleProjekte = Array.from({ length: 36 }, (_, i) => ({
    id: `p-${i + 1}`,
    label: `${ORTE_P[i % ORTE_P.length]} ${THEMEN_P[i % THEMEN_P.length]} ${Math.floor(i / 8) + 1}`,
    icon: 'file-image',
    iconVariant: /** @type {'regular'} */ ('regular'),
  }));
  let randWahl = $state('');
  const randMenue = [
    { id: 'neu', label: 'Neues Projekt …', icon: 'plus', shortcut: '⌘N' },
    {
      id: 'zuletzt',
      label: 'Zuletzt geöffnet',
      icon: 'clock-rotate-left',
      items: [
        { id: 'z1', label: 'Offline-Wissen Titelbild' },
        { id: 'z2', label: 'Speicherpreise Grafik' },
        { id: 'alle', label: 'Alle Projekte', icon: 'folder', iconVariant: 'regular', items: alleProjekte },
      ],
    },
    { type: 'separator' },
    { id: 'schliessen', label: 'Schließen', icon: 'xmark', shortcut: '⌘W' },
  ];

  // ---------- Knopf mit Menü ----------
  let knopfWahl = $state('');
  const tafelmenue = [
    { id: 'schliessen', label: 'Tafel schließen', icon: 'xmark', shortcut: '' },
    { id: 'loesen', label: 'Tafel lösen', icon: 'up-right-from-square' },
    { id: 'einklappen', label: 'Zu Symbol einklappen', icon: 'angles-right' },
    { type: 'separator' },
    { id: 'merken', label: 'Anordnung im Profil merken', icon: 'thumbtack' },
  ];
  const exportieren = [
    { id: 'webp', label: 'Als WebP …', icon: 'image' },
    { id: 'png', label: 'Als PNG …', icon: 'image' },
    { id: 'jpg', label: 'Als JPEG …', icon: 'image' },
    { type: 'separator' },
    { id: 'ebenen', label: 'Ebenen als Dateien …', icon: 'layer-group' },
    { id: 'freistellen', label: 'Freigestellt exportieren …', icon: 'scissors', ort: 'Leitstelle', disabled: true, reason: 'Nur mit Verbindung zur Leitstelle' },
  ];

  // ---------- Dialog ----------
  let weitergeben = $state(true);
  let echt = $state(false);
  let reiter = $state('vault');
  let name = $state('offline-wissen-titelbild');
  let format = $state('webp');
  let metadaten = $state(true);
  let breite = $state(1200);
  let hoehe = $state(630);
  let gesendet = $state('');
  const formate = [
    { value: 'webp', label: 'WebP' },
    { value: 'png', label: 'PNG' },
    { value: 'jpg', label: 'JPEG' },
  ];

  // ---------- Schublade ----------
  let schublade = $state(true);
  let modalOffen = $state(false);
  let deckkraft = $state(100);

  // ---------- Infofenster ----------
  let groesse = $state(24);
  let haerte = $state(80);
  let abstand = $state(25);
  let farbeOffen = $state(false);
</script>

<Specimen id="atelier/menu">
  <div class="flex flex-wrap items-start gap-10">
    <div class="grid grid-cols-[minmax(0,1fr)] gap-at-l6">
      <span class={caption}>Menü Ansicht · Haken, Kopfzeile, Untermenü, gesperrt mit Grund, Darstellung als Einfachwahl</span>
      <MenuList items={ansicht} label="Ansicht" onselect={waehleAnsicht} />
    </div>
    <div class="grid grid-cols-[minmax(0,1fr)] max-w-[20rem] gap-at-l6 text-at-basis text-at-text-2">
      <p class={HEADLINE}>Zustand</p>
      <p>Lineale {lineale ? 'an' : 'aus'} · Raster {raster ? 'an' : 'aus'} · Hilfslinien {hilfslinien ? 'an' : 'aus'}</p>
      <p>Darstellung: {THEMEN[/** @type {'hell'} */ (thema)]}</p>
      <p>Zuletzt gewählt: {gewaehlt || 'noch nichts'}</p>
      <p class={caption}>Überfahren mit der Maus oder Tab in das Menü, dann Pfeile, Pos1, Ende, Anfangsbuchstabe, Enter; Pfeil rechts öffnet "Hilfslinien".</p>
    </div>
    <div class="ml-auto grid justify-items-end gap-at-l6">
      <span class={caption}>am rechten Rand: Untermenüs weichen nach links aus, 36 Projekte rollen</span>
      <MenuButton label="Projekte" icon="folder-open" align="end" items={randMenue} onselect={(e) => (randWahl = e.label ?? '')} />
      <span class={caption}>Gewählt: {randWahl || 'noch nichts'}</span>
    </div>
  </div>
</Specimen>

<Specimen id="atelier/menu-button">
  <div class="space-y-5 pb-36">
    <div class="flex flex-wrap items-center gap-at-l12">
      <MenuButton label="Exportieren" icon="download" items={exportieren} onselect={(e) => (knopfWahl = e.label ?? '')} />
      <MenuButton label="Mehr" variant="quiet" items={tafelmenue} onselect={(e) => (knopfWahl = e.label ?? '')} />
      <span class="flex h-at-reiterzeile items-center bg-at-leiste px-at-l4 shadow-[inset_0_-1px_0_var(--at-rand)]">
        <span class="px-at-l8 font-semibold">Ebenen</span>
        <MenuButton label="Tafelmenü" icon="bars" iconOnly iconSize="tab" align="end" items={tafelmenue} onselect={(e) => (knopfWahl = e.label ?? '')} />
      </span>
      <MenuButton label="Exportieren" icon="download" items={exportieren} disabled reason="Kein Dokument offen" />
    </div>
    <p class={caption}>Knopf · stiller Knopf · Symbolknopf in der Reiterzeile (rechtsbündig) · gesperrt mit Grund. Gewählt: {knopfWahl || 'noch nichts'}</p>
  </div>
</Specimen>

{#snippet inhalt()}
  <div class={DIALOG_SPLIT}>
    <div class="@[36rem]:col-span-2">
      <Tabs
        variant="dialog"
        label="Ziel"
        bind:value={reiter}
        options={[
          { value: 'vault', label: 'An ImageVault' },
          { value: 'datei', label: 'Als Datei' },
          { value: 'druck', label: 'Drucken', disabled: true, reason: 'Kein Drucker eingerichtet' },
        ]}
      />
    </div>
    <div class="aspect-[1200/630] w-full max-w-[calc(13.75rem*var(--at-faktor))] overflow-hidden border border-at-rand bg-at-feld">
      <Bild bild={bildFuer('b3')} class="size-full object-cover" />
    </div>
    <div class="grid grid-cols-[minmax(0,1fr)] content-start gap-at-l6">
      <FormRow label="Name" cols="dialog">{#snippet children(f)}<TextInput id={f.id} bind:value={name} />{/snippet}</FormRow>
      <FormRow label="Format" cols="dialog">{#snippet children(f)}<Select id={f.id} bind:value={format} options={formate} />{/snippet}</FormRow>
      <FormRow label="Größe" cols="dialog" group>
        {#snippet children()}
          <span class="flex flex-wrap items-center gap-at-l6">
            <NumberField label="B" bind:value={breite} unit="px" width="b62" min={1} max={8000} />
            <NumberField label="H" bind:value={hoehe} unit="px" width="b62" min={1} max={8000} />
          </span>
        {/snippet}
      </FormRow>
      <FormRow label="" cols="dialog">{#snippet children()}<Checkbox bind:checked={metadaten} label="Metadaten" />{/snippet}</FormRow>
    </div>
    <div class="@[36rem]:col-span-2">
      <Alert>Neue Fassung neben dem Original. Die Begleitdatei verweist auf Original, Projekt und Schritte; das Original bleibt unverändert.</Alert>
    </div>
  </div>
{/snippet}
{#snippet fuss(/** @type {() => void} */ zu)}
  <Button onclick={zu}>Abbrechen</Button>
  <Button variant="primary" onclick={() => ((gesendet = `${name}.${format}`), zu())}>Weitergeben</Button>
{/snippet}

<Specimen id="atelier/dialog">
  <div class="space-y-4">
    <div class="flex flex-wrap items-center gap-at-l12">
      <Button icon="share-from-square" variant="primary" onclick={() => (echt = true)}>Dialog öffnen (ziehbar)</Button>
      <Button onclick={() => (weitergeben = !weitergeben)}>{weitergeben ? 'Muster schließen' : 'Muster zeigen'}</Button>
      <span class={caption}>{gesendet ? `Weitergegeben: ${gesendet}` : 'Esc, Schleier und Schließen schließen; Enter im Namen gibt weiter'}</span>
    </div>
    <div class="relative h-[36rem] overflow-hidden bg-at-grund shadow-[0_0_0_1px_var(--at-rand)]">
      <Dialog bind:open={weitergeben} title="An ImageVault geben" preview>
        {@render inhalt()}
        {#snippet footer()}{@render fuss(() => (weitergeben = false))}{/snippet}
      </Dialog>
      {#if !weitergeben}<p class="grid h-full place-items-center {caption}">Muster geschlossen</p>{/if}
    </div>
    <Dialog bind:open={echt} title="An ImageVault geben" draggable onconfirm={() => ((gesendet = `${name}.${format}`), (echt = false))}>
      {@render inhalt()}
      {#snippet footer()}{@render fuss(() => (echt = false))}{/snippet}
    </Dialog>
  </div>
</Specimen>

<Specimen id="atelier/drawer">
  <div class="space-y-4">
    <div class="flex flex-wrap items-center gap-at-l12">
      <Button onclick={() => (schublade = !schublade)}>{schublade ? 'Schublade schließen' : 'Schublade öffnen'}</Button>
      <Button onclick={() => (modalOffen = true)}>Modal öffnen (mit Schleier)</Button>
      <span class={caption}>Neben der Arbeit bleibt die Fläche bedienbar; modal hält den Fokus, Esc schließt.</span>
    </div>
    <div class="relative h-[24rem] overflow-hidden bg-at-grund shadow-[0_0_0_1px_var(--at-rand)]">
      <div class="absolute inset-y-8 left-8 w-[min(26rem,calc(100%-24rem))] overflow-hidden shadow-at-leinwand">
        <Bild bild={bildFuer('b5')} class="size-full object-cover" />
      </div>
      <Drawer bind:open={schublade} title="Eigenschaften der Ebene">
        <FormRow label="Name">{#snippet children(f)}<TextInput id={f.id} value="Licht" size="sm" />{/snippet}</FormRow>
        <FormRow label="Deckkraft">{#snippet children()}<NumberField label="Deckkraft" showLabel={false} bind:value={deckkraft} unit="%" min={0} max={100} width="b54" />{/snippet}</FormRow>
        <Checkbox label="Sichtbar" checked />
        <Checkbox label="Position sperren" />
        {#snippet footer()}<Button size="sm" onclick={() => (schublade = false)}>Fertig</Button>{/snippet}
      </Drawer>
      <Drawer bind:open={modalOffen} title="Verlauf" modal side="left">
        <p class="text-at-text-2">Zwölf Schritte, der letzte zuerst. Ein Klick springt zurück.</p>
        {#snippet footer()}<Button size="sm" onclick={() => (modalOffen = false)}>Schließen</Button>{/snippet}
      </Drawer>
    </div>
  </div>
</Specimen>

<Specimen id="atelier/tooltip">
  <div class="space-y-6 pb-16">
    <div class="flex flex-wrap items-center gap-at-l12">
      <Tooltip text="Neue Ebene" shortcut="⇧⌘N"><Button size="sm" icon="square-plus" iconVariant="regular">Neu</Button></Tooltip>
      <Tooltip text="Ebene duplizieren" shortcut="⌘J"><Button size="sm" icon="copy">Duplizieren</Button></Tooltip>
      <Tooltip text="Hintergrund entfernen" reason="Nur mit Verbindung zur Leitstelle"><Button size="sm" icon="scissors" disabled>Freistellen</Button></Tooltip>
    </div>
    <div class="flex flex-wrap items-start gap-10">
      <span class="grid grid-cols-[minmax(0,1fr)] gap-at-l4"><span class={caption}>dauerhaft sichtbar unter dem Auslöser</span>
        <Tooltip text="Rückgängig" shortcut="⌘Z" shown><Button size="sm" icon="rotate-left">Rückgängig</Button></Tooltip>
      </span>
      <span class="grid grid-cols-[minmax(0,1fr)] gap-at-l4 pl-24"><span class={caption}>mit Grund als zweite Zeile</span>
        <Tooltip text="Maske aus Auswahl" reason="Erst eine Auswahl ziehen" shown><Button size="sm" icon="mask" disabled>Maske</Button></Tooltip>
      </span>
    </div>
  </div>
</Specimen>

<Specimen id="atelier/popover">
  <div class="grid grid-cols-[minmax(0,1fr)] gap-at-l12">
    <span class="grid grid-cols-[minmax(0,1fr)] gap-at-l4">
      <span class={caption}>Knopf · Symbolknopf · eigener Auslöser · Breite nach Inhalt · gesperrt; Klick öffnet, Fokus springt hinein, Esc und Klick daneben schließen</span>
      <span class="flex flex-wrap items-center gap-at-l6">
        <Popover label="Pinselspitze" title="Pinselspitze" icon="paintbrush">{@render spitze()}</Popover>
        <Popover label="Einstellungen der Auswahl" icon="sliders" iconOnly width="schmal">
          <Checkbox label="Glätten" checked />
          <Checkbox label="Alle Ebenen" />
        </Popover>
        <Popover label="Vordergrundfarbe" title="Vordergrundfarbe" bind:open={farbeOffen} width="schmal">
          {#snippet trigger(attrs)}
            <button type="button" {...attrs} aria-label="Vordergrundfarbe" class="at-fokus grid size-at-farbfeld place-items-center border border-at-rand-stark bg-at-vordergrund"></button>
          {/snippet}
          <p class="font-at-zahl">#E8590C</p>
          <p class={caption}>Farbwähler steht in den Werkzeugen.</p>
        </Popover>
        <Popover label="Ebenenvorschau" title="Ebenenvorschau" icon="images" width="auto">{@render vorschau()}</Popover>
        <Popover label="Textur" icon="wand-magic-sparkles" disabled reason="Nur mit Verbindung zur Leitstelle"><p>Textur</p></Popover>
      </span>
    </span>
    <span class="grid grid-cols-[minmax(0,1fr)] gap-at-l4 pb-[8.5rem]">
      <span class={caption}>offen (Muster) mit Kopf und Schließen · Größe: {groesse} px</span>
      <span class="flex flex-wrap items-start gap-[18rem]">
        <Popover label="Pinselspitze" title="Pinselspitze" icon="paintbrush" open preview>{@render spitze()}</Popover>
        <Popover label="Ebenenvorschau" title="Ebenenvorschau (Breite nach Inhalt)" icon="images" width="auto" open preview>{@render vorschau()}</Popover>
      </span>
    </span>
  </div>
</Specimen>

{#snippet spitze()}
  <FormRow label="Größe">{#snippet children()}<NumberField label="Größe" showLabel={false} bind:value={groesse} unit="px" min={1} max={500} width="b62" />{/snippet}</FormRow>
  <FormRow label="Härte">{#snippet children()}<NumberField label="Härte" showLabel={false} bind:value={haerte} unit="%" min={0} max={100} width="b62" />{/snippet}</FormRow>
  <FormRow label="Abstand">{#snippet children()}<NumberField label="Abstand" showLabel={false} bind:value={abstand} unit="%" min={1} max={200} width="b62" />{/snippet}</FormRow>
{/snippet}

{#snippet vorschau()}
  <div class="flex gap-at-l6">
    {#each ['b1', 'b2', 'b3'] as b (b)}<div class="aspect-video w-[calc(9rem*var(--at-faktor))] overflow-hidden border border-at-rand"><Bild bild={bildFuer(b)} class="size-full object-cover" /></div>{/each}
  </div>
  <p class="text-at-status text-at-text-3">Breite nach Inhalt: der Inhalt bestimmt sie, das Fenster begrenzt sie.</p>
{/snippet}
