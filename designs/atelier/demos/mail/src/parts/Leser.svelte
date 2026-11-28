<script>
  // atelier/mail-reader - Lesebereich (Vorgabe 5.2) auf --at-feld: Kopf mit Betreff, Knöpfen (Antworten, Allen
  // antworten, Weiterleiten), Absender mit Avatar und den Angaben als Begriffsliste (Von, An, Kopie, Datum); darunter
  // der Text in 12,5 px bei höchstens 70 Zeichen und die Anhänge als Medienzeilen mit Vorschau, Größe und Sichern.
  // Eine ungelesene Nachricht gilt nach kurzer Zeit im Lesebereich als gelesen. Mehrere gewählt: Anzahl und Befehle
  // für alle; Entwürfe bieten Weiterschreiben an, Unerwünschtes einen Hinweis.
  import { Heading, Button, ButtonGroup, Avatar, DescriptionList, Prose, Section, MediaObject, IconButton, FileKind, EmptyState, Alert, SCROLLBARS } from '@designkatalog/atelier';
  import { Bild } from '@designkatalog/demo-kit';
  import { bildFuer } from '@designkatalog/demo-content';
  import { nachrichten } from '../lib/zustand.svelte.js';
  import { groesseText, zeitLang, kontaktText } from '../data.js';

  /** @type {{ z: import('../lib/zustand.svelte.js').Mail, befehle: Map<string, import('../lib/befehle.js').Befehl> }} */
  let { z, befehle } = $props();

  const m = $derived(z.gewaehlt.length === 1 ? z.gewaehlt[0] : null);
  const art = $derived(m ? z.post.postfach(m.ordner)?.art : '');

  // Gelesen nach 1,2 s im Lesebereich; ein Wechsel vorher bricht ab
  $effect(() => {
    const id = m && !m.gelesen ? m.id : null;
    if (!id) return;
    const t = setTimeout(() => z.post.gelesen([id], true), 1200);
    return () => clearTimeout(t);
  });

  /** @param {string} id */
  function knopf(id) {
    const b = /** @type {import('../lib/befehle.js').Befehl} */ (befehle.get(id));
    const bereit = b.bereit?.() ?? true;
    return { disabled: bereit !== true, reason: bereit === true ? undefined : bereit, onclick: () => b.run() };
  }
  const absaetze = $derived(m ? m.text.split(/\n{2,}/) : []);
  const angaben = $derived(
    m
      ? [
          { term: 'Von', value: kontaktText(m.von) },
          { term: 'An', value: m.an.map(kontaktText).join(', ') || 'noch niemand' },
          ...(m.kopie.length ? [{ term: 'Kopie', value: m.kopie.map(kontaktText).join(', ') }] : []),
          { term: 'Datum', value: zeitLang(m.zeit), numeric: true },
        ]
      : [],
  );
  const summe = $derived(m ? m.anhaenge.reduce((s, a) => s + a.groesse, 0) : 0);

  /** @param {string} name */
  const sichere = (name) => z.melde({ tone: 'gut', title: `${name} gesichert`, text: 'Die Datei liegt jetzt in Downloads.' });
</script>

<article data-el="atelier/mail-reader" aria-label="Lesebereich" class="flex h-full min-h-0 min-w-0 flex-1 flex-col bg-at-feld">
  {#if m}
    <header class="grid gap-at-l8 bg-at-flaeche px-at-l12 pt-at-l10 pb-at-l8 shadow-[inset_0_-1px_0_var(--at-rand)]">
      <div class="flex min-w-0 flex-wrap items-start gap-x-at-l12 gap-y-at-l6">
        <Heading level={2} class="min-w-0 flex-[1_1_16rem]">{m.betreff}</Heading>
        <ButtonGroup label="Antworten">
          {#if art === 'entwuerfe'}
            <Button variant="primary" icon="file-pen" {...knopf('entwurf')}>Weiterschreiben</Button>
          {:else}
            <Button size="sm" icon="reply" {...knopf('antworten')}>Antworten</Button>
            <Button size="sm" icon="reply-all" {...knopf('allen')}>Allen</Button>
            <Button size="sm" icon="share" {...knopf('weiterleiten')}>Weiterleiten</Button>
          {/if}
        </ButtonGroup>
      </div>
      <div class="grid min-w-0 grid-cols-[auto_minmax(0,1fr)] items-start gap-x-at-l10">
        <Avatar name={m.von.name} size="lg" tone={art === 'gesendet' || art === 'entwuerfe' ? 'neutral' : 'akzent'} />
        <DescriptionList items={angaben} class="[--at-b-bez:calc(3.5rem*var(--at-faktor))]" />
      </div>
    </header>
    <div class={['min-h-0 flex-1 overflow-y-auto px-[calc(1rem*var(--at-faktor))] py-at-l12', SCROLLBARS]}>
      <div class="grid max-w-[70ch] gap-at-l12">
        {#if art === 'unerwuenscht'}
          <Alert tone="warn" title="Als unerwünscht erkannt">
            Verweise und Bilder sind ausgeschaltet. Stimmt das nicht, lege die Nachricht zurück in den Eingang.
            {#snippet actions()}<Button size="sm" icon="inbox" {...knopf('erwuenscht')}>Doch erwünscht</Button>{/snippet}
          </Alert>
        {/if}
        <Prose>
          {#each absaetze as absatz, i (i)}
            <p class="whitespace-pre-line">{absatz}</p>
          {/each}
        </Prose>
        {#if m.anhaenge.length}
          <Section title={m.anhaenge.length === 1 ? '1 Anhang' : `${m.anhaenge.length} Anhänge`} icon="paperclip" line>
            {#snippet aside()}<span class="font-at-zahl">{groesseText(summe)}</span>{/snippet}
            <div class="grid gap-at-l1 border border-at-rand bg-at-flaeche">
              {#each m.anhaenge as a (a.id)}
                {@const b = a.bild ? bildFuer(a.bild) : null}
                <MediaObject title={a.name} sub={b ? `Bild, ${b.breite} x ${b.hoehe} px` : undefined} size="gross">
                  {#snippet media()}
                    {#if b}<Bild bild={b} eager />{:else}<FileKind name={a.name} iconOnly class="text-[calc(1rem*var(--at-faktor))]" />{/if}
                  {/snippet}
                  {#snippet aside()}
                    <span class="font-at-zahl">{groesseText(a.groesse)}</span>
                    <IconButton label="{a.name} sichern" icon="download" onclick={() => sichere(a.name)} />
                  {/snippet}
                </MediaObject>
              {/each}
            </div>
            {#if m.anhaenge.length > 1}
              <div><Button size="sm" icon="download" {...knopf('anhaenge-sichern')}>Alle sichern</Button></div>
            {/if}
          </Section>
        {/if}
      </div>
    </div>
  {:else if z.gewaehlt.length > 1}
    <div class="grid h-full place-items-center">
      <EmptyState icon="layer-group" title="{nachrichten(z.gewaehlt.length)} gewählt" text="Befehle wirken auf alle gewählten Nachrichten.">
        {#snippet action()}
          <Button size="sm" icon="envelope-open" iconVariant="regular" {...knopf('gelesen')}>{typeof befehle.get('gelesen')?.label === 'function' ? /** @type {any} */ (befehle.get('gelesen')).label() : ''}</Button>
          <Button size="sm" icon="box-archive" {...knopf('archivieren')}>Archivieren</Button>
          <Button size="sm" variant="danger" icon="trash-can" iconVariant="regular" {...knopf('loeschen')}>Löschen</Button>
        {/snippet}
      </EmptyState>
    </div>
  {:else}
    <div class="grid h-full place-items-center">
      <EmptyState icon="envelope" iconVariant="regular" text="Keine Nachricht gewählt. Eine Nachricht in der Liste wählen, um sie hier zu lesen." />
    </div>
  {/if}
</article>
