<script>
  import { Alert, Banner, Toast, ToastStack, Progress, Spinner, Skeleton, EmptyState, ErrorPage, Job, Button, Grid, Section, CodeStamp, EYEBROW } from '@designkatalog/kiste';
  import Specimen from '../Specimen.svelte';

  const caption = 'text-ki-klein text-ki-tinte-leise';
  const fassung = 'grid min-w-0 content-start gap-2';

  let shown = $state(true);
  let toasts = $state([{ id: 1, text: '1 Tab verbraucht, 89 übrig', stay: true }]);
  let counter = $state(1);
  let last = $state('');
  let tries = $state(0);

  function book() {
    counter += 1;
    toasts = [{ id: counter, text: `${counter} Tabs verbraucht, ${90 - counter} übrig` }, ...toasts].slice(0, 3);
  }
  const drop = (id) => (toasts = toasts.filter((t) => t.id !== id));
</script>

<Specimen id="kiste/alert">
  <div class="space-y-5">
    <div class="grid grid-cols-[22.5rem_minmax(0,1fr)] items-start gap-6">
      <div data-oberflaeche="handy" class={fassung}>
        <span class={EYEBROW}>Telefon: Handlungen darunter</span>
        <Alert tone="messing" title="Joghurt">läuft in 3 Tagen ab.
          {#snippet actions()}<Button size="sm" variant="quiet" iconRight="chevron-right">Ansehen</Button>{/snippet}
        </Alert>
        <Alert tone="hilfe" text="Ein Behälter kann anderes enthalten. Ein Ding liegt nur irgendwo." />
      </div>
      <div data-oberflaeche="rechner" class={fassung}>
        <span class={EYEBROW}>Rechner: Handlung rechts</span>
        <Alert tone="neutral" icon="plug-circle-xmark" text="Keine Verbindung zum Dienst. Neuer Versuch in 8 Sekunden.">
          {#snippet actions()}<Button size="sm" onclick={() => (tries += 1)}>Jetzt versuchen</Button>{/snippet}
        </Alert>
        <Alert tone="messing" icon="arrows-rotate" text="Neue Fassung bereit. Sie wird beim nächsten Seitenwechsel geladen.">
          {#snippet actions()}<Button size="sm" variant="quiet">Jetzt neu laden</Button>{/snippet}
        </Alert>
        <Alert tone="gefahr" text="Der Inhalt ließ sich nicht laden: Der Dienst antwortet nicht.">
          {#snippet actions()}<Button size="sm" onclick={() => (tries += 1)}>Erneut versuchen</Button>{/snippet}
        </Alert>
        <Alert tone="gut" title="Gespeichert." text="Alle 3 Felder übernommen." />
        <Alert tone="neutral" icon="qrcode">Code <CodeStamp code="Q4M8" />: Dieser Code ist frei. Kein Eintrag trägt dieses Etikett.
          {#snippet actions()}<Button size="sm" variant="quiet">Zum Lager</Button>{/snippet}
        </Alert>
        {#if shown}
          <Alert tone="hilfe" text="Tipp: Mit langem Drücken auf eine Zeile öffnen sich ihre Aktionen." ondismiss={() => (shown = false)} />
        {:else}
          <Button size="sm" variant="quiet" icon="rotate-left" onclick={() => (shown = true)}>Tipp wieder zeigen</Button>
        {/if}
        <p class={caption}>Versuche: {tries}</p>
      </div>
    </div>
  </div>
</Specimen>

<Specimen id="kiste/banner" bleed>
  <div class="grid">
    <Banner text="Keine Verbindung. Änderungen werden gesammelt und später gesendet.">
      {#snippet action()}<Button size="sm" variant="quiet">Jetzt versuchen</Button>{/snippet}
    </Banner>
    <Banner tone="fassung" text="Neue Fassung bereit. Sie wird beim nächsten Seitenwechsel geladen.">
      {#snippet action()}<Button size="sm" variant="quiet">Neu laden</Button>{/snippet}
    </Banner>
    <Banner tone="hilfe" text="Info-Modus: Tippen erklärt statt zu handeln.">
      {#snippet action()}<Button size="sm" variant="quiet">Beenden</Button>{/snippet}
    </Banner>
    <Banner tone="gefahr" text="Sitzung läuft in 2 Minuten ab." />
    <div data-oberflaeche="handy" class="max-w-[24.5rem]">
      <Banner text="Keine Verbindung zum Dienst.">{#snippet action()}<Button size="sm" variant="quiet">Versuchen</Button>{/snippet}</Banner>
    </div>
  </div>
</Specimen>

<Specimen id="kiste/toast">
  <div class="grid grid-cols-2 gap-6">
    <div class={fassung}>
      <span class={EYEBROW}>Rechner</span>
      <div data-oberflaeche="rechner" class="grid max-w-[23.75rem] gap-2">
        <Toast text="1 Tab verbraucht, 89 übrig" duration={0} onundo={() => (last = 'Rückgängig')} />
        <Toast text="Geschirrtabs nach Spülenschrank bewegt" duration={0} ondismiss={() => (last = 'geschlossen')} />
        <Toast tone="fehler" text="Danach wurde weiter gebucht. Erst das Spätere zurücknehmen." ondismiss={() => (last = 'Fehler geschlossen')} />
      </div>
    </div>
    <div class={fassung}>
      <span class={EYEBROW}>Telefon</span>
      <div data-oberflaeche="handy" class="grid max-w-[22.5rem] gap-2">
        <Toast text="1 Tab verbraucht, 89 übrig" duration={0} onundo={() => (last = 'Rückgängig')} />
        <Toast tone="fehler" text="Keine Verbindung. Die Buchung wartet." ondismiss={() => (last = 'Fehler geschlossen')} />
      </div>
      <p class={caption}>Zuletzt: {last || 'nichts'} · Standzeit 8 s mit Rückgängig, Fehler bleiben</p>
    </div>
  </div>
</Specimen>

<Specimen id="kiste/toast-stack">
  <div class="grid gap-3">
    <div class="flex flex-wrap items-center gap-3">
      <Button variant="primary" icon="minus" onclick={book}>1 Tab verbrauchen</Button>
      <span class={caption}>Neueste oben, höchstens drei, neue stehen 8 s (beim Überfahren angehalten), die erste bleibt bis Rückgängig</span>
    </div>
    <ToastStack placement="inline">
      {#each toasts as t (t.id)}
        <Toast text={t.text} duration={t.stay ? 0 : 8000} onundo={() => drop(t.id)} onexpire={() => drop(t.id)} />
      {/each}
    </ToastStack>
    {#if !toasts.length}<p class={caption}>Keine Meldung offen.</p>{/if}
  </div>
</Specimen>

<Specimen id="kiste/progress">
  <Grid cols={2} gap={6}>
    <div class="grid content-start gap-5">
      <Progress value={60} label="Schritt 2 von 3: Bild auswerten" detail="60 Prozent, noch etwa 20 Sekunden" />
      <Progress value={100} tone="gut" label="Sicherung fertig" detail="1.148 Gegenstände, 312 Bilder" />
      <Progress value={18} tone="gefahr" label="Speicher fast voll" detail="18 Prozent frei" />
    </div>
    <div class="grid content-start gap-5">
      <Progress label="Abgleich mit dem Katalog" detail="Dauer unbekannt" />
      <Progress
        label="Lager nach Sorte"
        segments={[
          { value: 46, tone: 'gut', label: 'Lebensmittel' },
          { value: 30, tone: 'warn', label: 'Haushalt' },
          { value: 8, tone: 'gefahr', label: 'Gefahrstoffe' },
          { value: 16, tone: 'tinte', label: 'Sonstiges' },
        ]}
      />
      <div class="grid gap-1 rounded-ki-2 bg-ki-tinte px-4 py-3 text-ki-auf-tinte">
        <Progress onInk value={42} label="Auf Tinte (onInk): Titel läuft" detail="1:24 von 3:20" />
      </div>
    </div>
  </Grid>
</Specimen>

<Specimen id="kiste/spinner">
  <div class="flex flex-wrap items-center gap-8">
    <Spinner size="klein" />
    <Spinner />
    <Spinner label="Bilder werden geladen" />
    <Spinner hideLabel label="lädt" />
    <Spinner size="gross" label="Lager wird geladen" />
    <Button loading>Speichern</Button>
  </div>
</Specimen>

<Specimen id="kiste/skeleton">
  <div class="grid grid-cols-[22.5rem_minmax(0,1fr)] items-start gap-6">
    <div data-oberflaeche="handy" class={fassung}>
      <span class={EYEBROW}>Telefon</span>
      <Skeleton shape="titel" />
      <Skeleton shape="kurz" />
      <Skeleton shape="zeile" />
      <Skeleton shape="zeile" />
    </div>
    <div data-oberflaeche="rechner" class={fassung}>
      <span class={EYEBROW}>Rechner</span>
      <Skeleton shape="titel" />
      <Skeleton lines={3} />
      <Grid cols={3} gap={3}>
        <Skeleton shape="karte" /><Skeleton shape="karte" /><Skeleton shape="karte" />
      </Grid>
      <div class="flex items-center gap-3"><Skeleton shape="kreis" /><Skeleton shape="kurz" class="flex-1" /></div>
    </div>
  </div>
</Specimen>

<Specimen id="kiste/empty-state">
  <div class="grid grid-cols-[22.5rem_minmax(0,1fr)] items-start gap-6">
    <div data-oberflaeche="handy" class="rounded-ki-2 border border-dashed border-ki-papier-linie">
      <EmptyState title="Hier liegt noch nichts" text="Lege den ersten Eintrag in diesem Behälter an.">
        {#snippet action()}<Button variant="primary" icon="plus">Eintrag anlegen</Button>{/snippet}
      </EmptyState>
    </div>
    <div data-oberflaeche="rechner" class="grid gap-4">
      <div class="rounded-ki-2 border border-dashed border-ki-papier-linie">
        <EmptyState icon="magnifying-glass" title="Nichts gefunden" text={'Kein Eintrag passt zu "Winterreifen". Prüfe die Schreibweise oder suche im ganzen Lager.'}>
          {#snippet action()}<Button>Im ganzen Lager suchen</Button>{/snippet}
        </EmptyState>
      </div>
      <div class="rounded-ki-2 border border-dashed border-ki-papier-linie">
        <EmptyState icon="cart-shopping" title="Einkaufsliste leer" text="Was unter den Mindestbestand fällt, kommt von selbst hierher." />
      </div>
    </div>
  </div>
</Specimen>

<Specimen id="kiste/error-page">
  <Grid cols={2} gap={4}>
    <div class="rounded-ki-2 border border-ki-papier-linie bg-ki-papier">
      <ErrorPage code="500" title="Fehler beim Laden" text="Der Dienst antwortet nicht. Deine Einträge sind sicher; es fehlt nur die Verbindung." detail="28.11.2026 09:58 · v1.0.117">
        {#snippet action()}<Button variant="primary" icon="rotate-right">Erneut versuchen</Button>{/snippet}
      </ErrorPage>
    </div>
    <div class="rounded-ki-2 border border-ki-papier-linie bg-ki-papier">
      <ErrorPage kind="fehlt" code="404" title="Eintrag nicht gefunden" text="Er wurde gelöscht oder liegt in einem Haushalt, zu dem du keinen Zugang hast.">
        {#snippet action()}<Button icon="house">Zum Lager</Button>{/snippet}
      </ErrorPage>
    </div>
    <div class="rounded-ki-2 border border-ki-papier-linie bg-ki-papier">
      <ErrorPage kind="sitzung" title="Sitzung abgelaufen" text="Aus Sicherheit nach 30 Tagen ohne Nutzung. Melde dich neu an; nichts geht verloren.">
        {#snippet action()}<Button variant="primary">Anmelden</Button>{/snippet}
      </ErrorPage>
    </div>
    <div class="rounded-ki-2 border border-ki-papier-linie bg-ki-papier">
      <ErrorPage kind="schmal" title="Fenster zu schmal" text="Die Rechner-Oberfläche braucht mindestens 1024 Bildpunkte. Ziehe das Fenster breiter oder öffne die Handy-Ansicht.">
        {#snippet action()}<Button icon="mobile-screen">Handy-Ansicht</Button>{/snippet}
      </ErrorPage>
    </div>
  </Grid>
</Specimen>

<Specimen id="kiste/job">
  <div data-oberflaeche="rechner" class="grid max-w-[27.5rem] gap-6">
    <Section title="Läuft und wartet" count="2 Vorgänge">
      <Job title="Foto erkennen: Sahne" value={60} step="Schritt 2 von 3: Bild auswerten" detail="60 Prozent, noch etwa 20 Sekunden">
        {#snippet actions()}<Button size="sm" title="Den Vorgang beenden; bisherige Zwischenergebnisse werden verworfen">Abbrechen</Button>{/snippet}
      </Job>
      <Job title="Kategorie und Icon vorschlagen: Verlängerungskabel" state="wartet" note="Wartet auf den KI-Rechner. Läuft von selbst weiter, sobald er antwortet.">
        {#snippet actions()}<Button size="sm">Abbrechen</Button>{/snippet}
      </Job>
    </Section>
    <Section title="Beendet" count="2 Vorgänge">
      <Job title="Abruf: Strichcode 4012345678901" state="fertig" detail="vor 2 Minuten, Vorschlag liegt bereit">
        {#snippet actions()}<Button size="sm">Entfernen</Button><Button size="sm" variant="primary">Vorschlag ansehen</Button>{/snippet}
      </Job>
      <Job title="Anreichern: Vitamin-Tabletten" state="gescheitert" detail="Das Arzneiverzeichnis antwortet nicht.">
        {#snippet actions()}<Button size="sm">Entfernen</Button><Button size="sm" icon="rotate-right">Wiederholen</Button>{/snippet}
      </Job>
    </Section>
  </div>
</Specimen>
