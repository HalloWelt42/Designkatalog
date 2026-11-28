<script>
  // atelier/mail-mailboxes - Tafel Postfächer (Vorgabe 5.2, G6): Baum mit den sammelnden Postfächern (Alle Eingänge,
  // Markiert) und je Konto Eingang, Entwürfe, Gesendet, Archiv, eigene Ordner, Unerwünscht und Papierkorb; die Zahl
  // nennt ungelesene Nachrichten (Entwürfe: alle). Ein Konto wählt seinen Eingang. Darunter die Konten mit Verbindung.
  import { Panel, TreeView, Section, StatusDot, IconButton } from '@designkatalog/atelier';

  /** @type {{ z: import('../lib/zustand.svelte.js').Mail, befehle: Map<string, import('../lib/befehle.js').Befehl> }} */
  let { z, befehle } = $props();

  const p = $derived(z.post);

  /** Zahl je Postfach: ungelesen, bei Entwürfen alle; ohne Zahl bleibt sie weg @param {import('../data.js').Postfach} pf */
  function zahl(pf) {
    const n = pf.art === 'entwuerfe' ? p.in(pf.id).length : ['gesendet', 'archiv'].includes(pf.art) ? 0 : p.ungelesen(pf.id);
    return n || undefined;
  }
  const knoten = $derived([
    ...p.postfaecher.filter((pf) => !pf.konto).map((pf) => ({ id: pf.id, label: pf.name, icon: pf.icon, iconVariant: pf.iconVariant, count: zahl(pf) })),
    ...p.konten.map((k) => ({
      id: `konto-${k.id}`,
      label: k.name,
      icon: k.icon,
      count: p.ungelesen(`${k.id}-eingang`) || undefined,
      children: p.postfaecher.filter((pf) => pf.konto === k.id).map((pf) => ({ id: pf.id, label: pf.name, icon: pf.icon, iconVariant: pf.iconVariant, count: zahl(pf) })),
    })),
  ]);
  let offen = $state(['konto-privat', 'konto-verein']);

  /** @param {string} id */
  function waehle(id) {
    z.oeffnePostfach(id.startsWith('konto-') ? `${id.slice(6)}-eingang` : id);
  }
  /** @param {string} id */
  function knopf(id) {
    const b = /** @type {import('../lib/befehle.js').Befehl} */ (befehle.get(id));
    const bereit = b.bereit?.() ?? true;
    return { disabled: bereit !== true, reason: bereit === true ? undefined : bereit, onclick: () => b.run() };
  }
  const konto = $derived(z.ordner?.konto ?? 'privat');
</script>

<div data-el="atelier/mail-mailboxes" class="flex h-full min-h-0 min-w-0 flex-1 flex-col">
  <Panel title="Postfächer" collapsible={false} grow bodyClass="gap-at-l8">
    {#snippet children()}
      <TreeView nodes={knoten} label="Postfächer" bind:expanded={offen} selected={z.postfach} onselect={waehle} bare countBoxed class="-mx-at-l8" />
      <Section title="Konten" icon="at" line>
        <ul class="m-0 grid list-none gap-at-l4 p-0">
          {#each p.konten as k (k.id)}
            <li class="grid min-w-0 gap-at-l1">
              <StatusDot tone={k.zustand}>{k.name} verbunden</StatusDot>
              <span class="truncate pl-[calc(0.875rem*var(--at-faktor))] font-at-zahl text-at-einheit text-at-text-3" title={k.adresse}>{k.adresse}</span>
            </li>
          {/each}
        </ul>
      </Section>
    {/snippet}
    {#snippet footer()}
      <IconButton label="Alle als gelesen markieren" icon="envelope-open" iconVariant="regular" {...knopf('alle-gelesen')} />
      <IconButton label="Papierkorb {konto === 'verein' ? 'Verein' : 'Privat'} leeren" icon="dumpster" {...knopf(`leeren-${konto}`)} />
    {/snippet}
  </Panel>
</div>
