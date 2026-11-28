<script>
  // atelier/dateien-places - Tafel Orte (Vorgabe 5.2, G6): Baum der Orte und Ordner mit Anzahl der Objekte, der offene
  // Ordner ist gewählt und seine Eltern sind aufgeklappt; darunter der Speicher des Orts als Balken mit Angabe.
  // Fuß mit Papierkorb leeren. Pfeiltasten wandern im Baum, Enter öffnet den Ordner.
  import { Panel, TreeView, Section, Progress, IconButton } from '@designkatalog/atelier';
  import { DATENTRAEGER, groesseText } from '../data.js';

  /** @type {{ z: import('../lib/zustand.svelte.js').Dateiverwaltung, befehle: Map<string, import('../lib/befehle.js').Befehl> }} */
  let { z, befehle } = $props();

  const a = $derived(z.ablage);

  /** Ordnerbaum: nur Ordner (auch leere mit Ordnersymbol), Zahl der Objekte darin @param {string | null} eltern @returns {any[]} */
  function zweige(eltern) {
    const liste = eltern === null ? a.orte : a.sortiert(eltern).filter((k) => k.ordner);
    return liste.map((k) => {
      const unter = zweige(k.id);
      return { id: k.id, label: k.name, icon: k.icon, count: a.kinder(k.id).length, children: unter };
    });
  }
  const knoten = $derived(zweige(null));

  let offen = $state(['persoenlich', 'persoenlich-bilder', 'netzablage']);
  // Eltern des offenen Ordners aufklappen, damit er im Baum sichtbar ist
  $effect(() => {
    const eltern = a.pfad(z.ordner).slice(0, -1).map((k) => k.id);
    const fehlt = eltern.filter((id) => !offen.includes(id));
    if (fehlt.length) offen = [...offen, ...fehlt];
  });

  const ort = $derived(a.ort(z.ordner));
  const traeger = $derived(DATENTRAEGER[/** @type {keyof typeof DATENTRAEGER} */ (ort?.id ?? 'persoenlich')] ?? DATENTRAEGER.persoenlich);

  /** @param {string} id */
  function knopf(id) {
    const b = /** @type {import('../lib/befehle.js').Befehl} */ (befehle.get(id));
    const bereit = b.bereit?.() ?? true;
    return { disabled: bereit !== true, reason: bereit === true ? undefined : bereit, onclick: () => b.run() };
  }
</script>

<div data-el="atelier/dateien-places" class="flex h-full min-h-0 min-w-0 flex-1 flex-col">
  <Panel title="Orte" collapsible={false} grow bodyClass="gap-at-l8">
    {#snippet children()}
      <TreeView nodes={knoten} label="Orte und Ordner" bind:expanded={offen} selected={z.ordner} onselect={(id) => z.oeffneOrdner(id)} bare class="-mx-at-l8" />
      <Section title="Speicher" icon="hard-drive" line>
        {#snippet aside()}{traeger.name}{/snippet}
        <Progress label="Belegt: {groesseText(traeger.belegt)} von {groesseText(traeger.gesamt)}" value={traeger.belegt} max={traeger.gesamt} tone="neutral" />
      </Section>
    {/snippet}
    {#snippet footer()}
      <IconButton label="Papierkorb leeren" icon="dumpster" {...knopf('papierkorb-leeren')} />
    {/snippet}
  </Panel>
</div>
