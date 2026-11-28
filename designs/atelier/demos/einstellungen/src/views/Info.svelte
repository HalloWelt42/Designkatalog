<script>
  // Bereich Info: Angaben zum Rechner als Begriffsliste und die Suche nach Aktualisierungen (Lader, dann Ergebnis).
  import { Button, DescriptionList, FormTable, Heading, QUIET } from '@designkatalog/atelier';
  import { einstellungen as e } from '../lib/einstellungen.svelte.js';
  import { INFO } from '../data.js';

  let suche = $state(/** @type {'ruhe' | 'laeuft' | 'fertig'} */ ('ruhe'));
  $effect(() => {
    if (suche !== 'laeuft') return;
    const t = setTimeout(() => (suche = 'fertig'), 1600);
    return () => clearTimeout(t);
  });
</script>

<Heading level={1} icon="circle-info">Info</Heading>
<p class={QUIET}>Angaben zu diesem Rechner.</p>

<FormTable title="Rechner" labelWidth="breit" gap="dialog" line>
  <DescriptionList variant="stapel" class="grid-cols-2 @[30rem]:grid-cols-3" items={[{ term: 'Name', value: e.werte.rechnername }, ...INFO]} />
</FormTable>

<FormTable title="Aktualisierung" labelWidth="breit" gap="dialog" line>
  <div class="flex flex-wrap items-center gap-at-l8">
    <Button icon="rotate" loading={suche === 'laeuft'} loadingLabel="Sucht" onclick={() => (suche = 'laeuft')}>Nach Aktualisierungen suchen</Button>
    <span class={QUIET} role="status">
      {suche === 'laeuft' ? 'Sucht nach Aktualisierungen …' : suche === 'fertig' ? 'Das System ist aktuell: Version 4.2.1.' : 'Zuletzt gesucht heute, 8:15.'}
    </span>
  </div>
</FormTable>
