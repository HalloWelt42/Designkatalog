<script>
  // Muster der Gruppe Abschnitte (Stufe 3). Abschnitte setzen sich aus den Bauteilen der anderen Gruppen zusammen;
  // die Dokuseite steht in Musterflächen mit fester Höhe (preview), Rechner, Tablet und Telefon nebeneinander.
  import {
    SectionHead,
    Announcement,
    Hero,
    Marquee,
    FeatureGrid,
    LogoCloud,
    Testimonials,
    Pricing,
    CallToAction,
    Faq,
    Footer,
    DocsLayout,
    Button,
    IconButton,
    CodeStamp,
    Counter,
    EYEBROW,
  } from '@designkatalog/kiste';
  import { Bild } from '@designkatalog/demo-kit';
  import { bildFuer } from '@designkatalog/demo-content';
  import Specimen from '../Specimen.svelte';

  const said = 'text-ki-klein text-ki-tinte-weich';
  const frame = 'relative overflow-hidden rounded-ki-2 border border-ki-papier-linie';

  // ---------- Ankündigung ----------
  let announced = $state(true);

  // ---------- Kopfbereich ----------
  let heroSaid = $state('');

  // ---------- Laufband ----------
  const sorts = [
    { label: 'Lebensmittel', tone: 'moos', icon: 'carrot', count: 48 },
    { label: 'Behälter', tone: 'messing', icon: 'box', count: 21 },
    { label: 'Werkzeug', icon: 'screwdriver-wrench', count: 57 },
    { label: 'Haushaltsmittel', icon: 'spray-can', count: 14 },
    { label: 'Gefahrstoff', tone: 'ochsenblut', icon: 'triangle-exclamation', count: 3 },
    { label: 'Kleidung', icon: 'shirt', count: 9 },
    { label: 'Bücher', icon: 'book', count: 51 },
    { label: 'Garten', tone: 'moos', icon: 'seedling', count: 9 },
    { label: 'Elektronik', icon: 'plug', count: 12 },
    { label: 'Ersatzteile', tone: 'messing', icon: 'gears', count: 26 },
  ];
  let marqueePaused = $state(false);

  // ---------- Funktionsraster ----------
  const features = [
    { id: 'f1', icon: 'qrcode', tone: 'messing', title: 'Jeder Ort hat einen Code', text: 'Vier Zeichen auf dem Etikett genügen, um Kiste, Fach oder Regal wiederzufinden.', href: '#codes' },
    { id: 'f2', icon: 'hourglass-half', tone: 'ochsenblut', title: 'Haltbarkeit im Blick', text: 'Was bald abläuft, steht auf dem Start, mit Datum in Worten.' },
    { id: 'f3', icon: 'folder-tree', tone: 'tinte', title: 'Lagerorte als Baum', text: 'Wohnung, Raum, Schrank und Fach, beliebig tief und mit Zählern je Ebene.', href: '#baum', linkLabel: 'Baum ansehen' },
    { id: 'f4', icon: 'camera', tone: 'moos', title: 'Scannen statt tippen', text: 'Strichcode oder Etikett scannen, Menge bestätigen, fertig.' },
    { id: 'f5', icon: 'users', title: 'Für den ganzen Haushalt', text: 'Alle sehen denselben Bestand; der Verlauf nennt, wer was bewegt hat.' },
    { id: 'f6', icon: 'cart-shopping', tone: 'messing', title: 'Einkauf aus dem Bestand', text: 'Was leer ist, landet auf der Einkaufsliste, ohne dass jemand rechnet.' },
  ];

  // ---------- Logoband ----------
  const places = [
    { id: 'p1', icon: 'house', label: 'Wohnung' },
    { id: 'p2', icon: 'stairs', label: 'Keller' },
    { id: 'p3', icon: 'warehouse', label: 'Garage' },
    { id: 'p4', icon: 'screwdriver-wrench', label: 'Werkstatt' },
    { id: 'p5', icon: 'seedling', label: 'Gartenhaus' },
    { id: 'p6', icon: 'people-roof', label: 'Vereinsheim' },
  ];

  // ---------- Stimmen ----------
  const voices = [
    { id: 'v1', quote: 'Die Winterreifen stehen jetzt unter einem Code, und keiner sucht mehr im Keller.', name: 'Kim', household: 'Haushalt am Hang', tone: 'moos' },
    { id: 'v2', quote: 'Was bald abläuft, sehe ich morgens auf dem Start. Mehr brauche ich nicht.', name: 'Alex', household: 'Haushalt Zuhause' },
    { id: 'v3', quote: 'Wir zählen die Vorräte einmal im Monat, die Einkaufsliste schreibt sich fast von selbst.', name: 'Robin', household: 'Wohngemeinschaft', tone: 'ochsenblut' },
  ];

  // ---------- Preise ----------
  const tiers = [
    { id: 't1', eyebrow: 'Ein Gerät', name: 'Allein', value: '1', unit: 'Mitglied', text: 'Ein Bestand auf einem Gerät, ohne Freigaben.', features: ['Lagerorte und Codes', 'Haltbarkeit und Einkauf', { text: 'Mitglieder mit Rollen', included: false }, { text: 'Mehrere Standorte', included: false }], action: 'So beginnen' },
    { id: 't2', eyebrow: 'Im Heimnetz', name: 'Haushalt', value: '6', unit: 'Mitglieder', text: 'Ein Bestand für alle, mit Verlauf je Person.', features: ['Lagerorte und Codes', 'Haltbarkeit und Einkauf', 'Mitglieder mit Rollen', { text: 'Mehrere Standorte', included: false }], action: 'Haushalt anlegen', recommended: true },
    { id: 't3', eyebrow: 'Mehrere Häuser', name: 'Verein', value: '3', unit: 'Standorte', text: 'Getrennte Lager unter einem Dach, gemeinsame Kategorien.', features: ['Lagerorte und Codes', 'Haltbarkeit und Einkauf', 'Mitglieder mit Rollen', 'Mehrere Standorte'], action: 'Standort verbinden', disabled: true, reason: 'Erst einen Haushalt anlegen, dann lassen sich Standorte verbinden.' },
  ];
  let chosenTier = $state('');

  // ---------- Häufige Fragen ----------
  const questions = [
    { id: 'q1', question: 'Was passiert mit dem Inhalt, wenn ich einen Behälter lösche?', answer: 'Du wählst vorher: Der Inhalt zieht eine Ebene höher oder in die Ablage. Gelöscht wird erst nach Drücken und Halten.' },
    { id: 'q2', question: 'Brauche ich für Codes einen Drucker?', answer: 'Nein. Der Code steht als vier Zeichen auf dem Etikett und lässt sich auch von Hand auf eine Kiste schreiben.' },
    { id: 'q3', question: 'Wie rechnet Kiste angebrochene Packungen?', answer: 'Gar nicht. Du stellst den Füllstand ein, die Menge steht danach als Text wie "1 Packung, halb voll".' },
    { id: 'q4', question: 'Kann ich Einträge zwischen Haushalten verschieben?', answer: '', disabled: true, reason: 'Nur mit mehreren Standorten' },
  ];
  let faqOpen = $state(['q1']);
  let faqMany = $state(['m1', 'm2']);
  const manyQuestions = [
    { id: 'm1', question: 'Wo liegen meine Daten?', answer: 'Auf deinem eigenen Gerät im Heimnetz. Kiste schickt nichts nach außen.' },
    { id: 'm2', question: 'Geht Kiste ohne Netz?', answer: 'Lesen ja; Buchungen warten, bis die Verbindung zurück ist, und das Band oben sagt es.' },
    { id: 'm3', question: 'Wie sichere ich den Bestand?', answer: 'Unter Verwaltung, Sicherung. Die Datei enthält alle Orte, Einträge und Bilder.' },
  ];

  // ---------- Fußzeile ----------
  const footColumns = [
    { id: 'c1', title: 'Lager', links: [{ label: 'Start', href: '#start' }, { label: 'Suche', href: '#suche' }, { label: 'Haltbarkeit', href: '#haltbarkeit' }] },
    { id: 'c2', title: 'Stammdaten', links: [{ label: 'Katalog', href: '#katalog' }, { label: 'Kategorien', href: '#kategorien' }, { label: 'Etiketten', href: '#etiketten' }] },
    { id: 'c3', title: 'Hilfe', links: [{ label: 'Erste Schritte', href: '#erste-schritte' }, { label: 'Codes drucken', href: '#codes-drucken' }, { label: 'Sicherung', href: '#sicherung' }] },
  ];
  let footFlips = $state(0);

  // ---------- Dokuseite ----------
  const docNav = [
    { id: 'lager', label: 'Lager', icon: 'house' },
    { id: 'suche', label: 'Suche', icon: 'magnifying-glass' },
    { id: 'haltbarkeit', label: 'Haltbarkeit', icon: 'hourglass-half', count: 3, countLabel: 'bald fällig' },
    { heading: 'Hilfe' },
    { id: 'handbuch', label: 'Handbuch', icon: 'book-open' },
    { id: 'kuerzel', label: 'Tastenkürzel', icon: 'keyboard' },
  ];
  const docToc = [
    { id: 'erste-schritte', label: 'Erste Schritte', href: '#erste-schritte' },
    { id: 'lagerorte', label: 'Lagerorte anlegen', href: '#lagerorte' },
    { id: 'behaelter', label: 'Behälter und Fächer', href: '#behaelter', level: 1 },
    { id: 'codes', label: 'Codes drucken', href: '#codes', level: 1 },
    { id: 'haltbarkeit', label: 'Haltbarkeit', href: '#haltbarkeit' },
    { id: 'mitglieder', label: 'Mitglieder', href: '#mitglieder' },
  ];
  const docNames = Object.fromEntries(docToc.map((t) => [t.id, t.label]));
  const docCrumbs = [
    { id: 'hilfe', label: 'Hilfe', href: '#' },
    { id: 'handbuch', label: 'Handbuch', href: '#' },
    { id: 'lagerorte', label: 'Lagerorte anlegen' },
  ];
  let docCurrent = $state('lagerorte');
  let docNav1 = $state('handbuch');
  let tabletCurrent = $state('lagerorte');
  let phoneCurrent = $state('lagerorte');
</script>

{#snippet docText()}
  <p>Ein Lagerort ist alles, was etwas enthält: ein Raum, ein Schrank, eine Kiste. Orte stecken ineinander, so tief du willst.</p>
  <h2>Einen Ort anlegen</h2>
  <ol>
    <li>Im Baum den Ort wählen, in dem der neue liegen soll.</li>
    <li><b>Hinzufügen</b> drücken und <b>Behälter</b> wählen.</li>
    <li>Namen eintragen; der Code wie <code>R2D5</code> entsteht von selbst.</li>
  </ol>
  <h2>Gut zu wissen</h2>
  <ul>
    <li>Codes enthalten nie I, L, O oder U, damit nichts verwechselt wird.</li>
    <li>Ein leerer Behälter bleibt stehen, bis du ihn löschst.</li>
  </ul>
{/snippet}

<Specimen id="kiste/section-head">
  <div class="grid gap-10">
    <SectionHead eyebrow="Lager" title="Was liegt wo, und wie viel davon" lead="Kiste führt den Bestand wie ein Lagerbuch auf Karopapier.">
      {#snippet actions()}
        <Button icon="up-down-left-right">Bewegen</Button>
        <Button variant="primary" icon="plus">Hinzufügen</Button>
      {/snippet}
    </SectionHead>
    <SectionHead align="center" display eyebrow="Für den Haushalt" title="Alles an seinem" accent="Platz" lead="Orte, Behälter und Gegenstände mit Code, Menge und Haltbarkeit." />
    <SectionHead number="03" eyebrow="Haltbarkeit" title="Bald fällig" />
  </div>
</Specimen>

<Specimen id="kiste/announcement" bleed>
  <div class="grid gap-3 py-6">
    {#if announced}
      <Announcement text="Neue Fassung 1.0.117 ist bereit. Neu laden übernimmt sie." href="#fassung" linkLabel="Was ist neu" ondismiss={() => (announced = false)} />
    {:else}
      <div class="flex items-center gap-3 px-6">
        <span class={said} role="status">Ankündigung geschlossen.</span>
        <Button size="sm" icon="rotate-left" onclick={() => (announced = true)}>Wieder zeigen</Button>
      </div>
    {/if}
    <Announcement tone="neutral" text="Keine Verbindung zum Dienst. Buchungen warten, bis sie zurück ist." href="#neu" linkLabel="Jetzt versuchen" />
    <Announcement tone="hilfe" text="Hilfe ist an: Tippe auf ein Teil, um zu sehen, was es tut." ondismiss={() => {}} dismissLabel="Hilfe beenden" />
    <Announcement tone="gefahr" text="3 Einträge sind abgelaufen." href="#haltbarkeit" linkLabel="Ansehen" />
  </div>
</Specimen>

<Specimen id="kiste/hero">
  <div class="grid gap-6">
    <Hero
      eyebrow="Inventar für Haushalt und Familie"
      title="Was liegt wo, und wie viel"
      accent="davon"
      lead="Orte, Behälter und Gegenstände mit Code, Menge und Haltbarkeit, für alle im Haushalt."
      coverLabel="Werkbank in der Garage"
    >
      {#snippet actions()}
        <Button variant="primary" size="lg" icon="plus" onclick={() => (heroSaid = 'Ersten Ort anlegen')}>Ersten Ort anlegen</Button>
        <Button size="lg" icon="camera" onclick={() => (heroSaid = 'Scannen')}>Scannen</Button>
      {/snippet}
      {#snippet meta()}
        <span><b class="text-ki-tinte-weich">148</b> Einträge</span>
        <span><b class="text-ki-tinte-weich">12</b> Orte</span>
        <span class="inline-flex items-center gap-2">zuletzt <CodeStamp code="R2D5" /></span>
      {/snippet}
      {#snippet cover()}<Bild bild={bildFuer('b4')} />{/snippet}
    </Hero>
    <p class={said} role="status">Gedrückt: {heroSaid || 'noch nichts'}</p>
    <div class="grid grid-cols-2 gap-6">
      <div class="grid content-start gap-2">
        <p class={EYEBROW}>Ohne Bild: Etikett als Bild, schmal untereinander</p>
        <Hero size={4} title="Ein Code für jede" accent="Kiste" lead="Etikett drucken, aufkleben, scannen." code="K4M8" ean="4006381333931" codeName="Vorratsschrank">
          {#snippet actions()}
            <Button variant="primary" icon="print">Etikett drucken</Button>
            <Button icon="qrcode">Code zuweisen</Button>
          {/snippet}
        </Hero>
      </div>
      <div class="grid content-start gap-2">
        <p class={EYEBROW}>Ohne Markenzeichen, Bild quadratisch</p>
        <Hero size={4} brand={false} eyebrow="Vorrat" title="Obst im Keller" lead="Ein Bild ganz eingepasst, nie beschnitten." ratio="square" coverLabel="Obstkiste im Keller">
          {#snippet actions()}<Button variant="primary" icon="arrow-right">Zum Keller</Button>{/snippet}
          {#snippet cover()}<Bild bild={bildFuer('n8')} />{/snippet}
        </Hero>
      </div>
    </div>
  </div>
</Specimen>

<Specimen id="kiste/marquee">
  <div class="grid gap-4">
    <div class="grid gap-2">
      <p class={EYEBROW}>Läuft ohne verringerte Bewegung, hält beim Überfahren</p>
      <Marquee items={sorts} label="Sorten im Lager" bind:paused={marqueePaused} />
      <p class={said} role="status">Laufband {marqueePaused ? 'angehalten' : 'läuft'}</p>
    </div>
    <div class="grid gap-2">
      <p class={EYEBROW}>Steht still, rollt von Hand, am Ende ausgeblendet</p>
      <Marquee items={sorts} label="Sorten im Lager, stehend" moving={false} />
    </div>
  </div>
</Specimen>

<Specimen id="kiste/feature-grid">
  <FeatureGrid eyebrow="Funktionen" title="Ein Lagerbuch, das mitdenkt" lead="Sechs Dinge, die Kiste jeden Tag tut." items={features} />
</Specimen>

<Specimen id="kiste/logo-cloud">
  <div class="grid gap-10">
    <LogoCloud title="Im Einsatz an diesen Orten" items={places} />
    <LogoCloud title="Kompakt, links" items={places.slice(0, 4)} align="start" size="auto" />
  </div>
</Specimen>

<Specimen id="kiste/testimonials">
  <Testimonials eyebrow="Stimmen" title="Aus den Haushalten" lead="Was sich geändert hat, seit alles einen Ort hat." items={voices} />
</Specimen>

<Specimen id="kiste/pricing">
  <div class="grid gap-3">
    <Pricing eyebrow="Ausbau" title="Drei Stufen" lead="Die Stufen zählen Mitglieder und Standorte, keine Kosten." {tiers} onchoose={(t) => (chosenTier = t.name)} />
    <p class={said} role="status">Gewählt: {chosenTier || 'noch keine Stufe'}</p>
  </div>
</Specimen>

<Specimen id="kiste/cta">
  <div class="grid gap-4">
    <CallToAction title="Bereit für den ersten Ort?" text="Ein Raum genügt; Behälter und Gegenstände kommen später dazu.">
      {#snippet actions()}
        <Button icon="file-import">Liste einlesen</Button>
        <Button variant="primary" icon="plus">Ersten Ort anlegen</Button>
      {/snippet}
    </CallToAction>
    <CallToAction title="3 Einträge abgelaufen" text="Entsorgen bucht sie aus und schreibt sie in den Verlauf." note="Entsorgte Einträge bleiben im Verlauf." noteIcon="clock-rotate-left">
      {#snippet actions()}
        <Button icon="list-check">Auswählen</Button>
        <Button variant="danger" icon="trash" disabled reason="Erst Einträge auswählen">Entsorgen</Button>
      {/snippet}
    </CallToAction>
    <div class="grid grid-cols-[24.5rem_minmax(0,1fr)] items-start gap-6">
      <CallToAction title="Schmal" text="Unter 40rem stehen die Knöpfe darunter.">
        {#snippet actions()}<Button variant="primary" icon="plus">Hinzufügen</Button>{/snippet}
      </CallToAction>
    </div>
  </div>
</Specimen>

<Specimen id="kiste/faq">
  <div class="grid grid-cols-2 items-start gap-8">
    <div class="grid gap-2">
      <Faq eyebrow="Fragen" title="Häufige Fragen" items={questions} bind:open={faqOpen} />
      <p class={said} role="status">Offen: {faqOpen.length ? faqOpen.map((id) => questions.find((q) => q.id === id)?.question).join(', ') : 'keine'}</p>
    </div>
    <div class="grid gap-2">
      <Faq title="Mehrere offen" items={manyQuestions} multiple bind:open={faqMany} />
      <p class={said} role="status">Offen: <Counter value={faqMany.length} tone="stark" /> von {manyQuestions.length}</p>
    </div>
  </div>
</Specimen>

<Specimen id="kiste/footer">
  <div class="grid gap-10">
    <Footer columns={footColumns} text="Inventar für Haushalt und Familie, selbst betrieben im Heimnetz." rights="© 2026 Haushalt Zuhause" version="v1.0.117">
      {#snippet aside()}
        <IconButton variant="bare" icon="circle-half-stroke" label="Thema wechseln" onclick={() => footFlips++} />
      {/snippet}
    </Footer>
    <p class={said} role="status">Thema gewechselt: {footFlips}-mal</p>
    <div class="grid grid-cols-[24.5rem_minmax(0,1fr)] items-start gap-6">
      <Footer columns={footColumns.slice(0, 2)} rights="© 2026" version="v1.0.117" status="getrennt" statusLabel="Dienst getrennt" />
    </div>
  </div>
</Specimen>

<Specimen id="kiste/docs-layout">
  <div class="grid gap-6">
    <div>
      <p class={[EYEBROW, 'mb-2']}>Rechner: Seitenleiste, Inhaltsverzeichnis, Langtext</p>
      <div class={[frame, 'h-[40rem]']}>
        <DocsLayout form="rechner" preview title={docNames[docCurrent]} eyebrow="Handbuch" toc={docToc} bind:current={docCurrent} crumbs={docCrumbs} nav={docNav} bind:navValue={docNav1} version="v1.0.117">
          {#snippet actions()}<Button icon="print">Drucken</Button>{/snippet}
          {@render docText()}
        </DocsLayout>
      </div>
      <p class={['mt-2', said]} role="status">Thema: {docNames[docCurrent]}</p>
    </div>
    <div class="grid grid-cols-[minmax(0,1fr)_24.5rem] items-start gap-6">
      <div>
        <p class={[EYEBROW, 'mb-2']}>Tablet: Verzeichnis als Schublade</p>
        <div class={[frame, 'h-[44rem]']}>
          <DocsLayout form="tablet" preview title={docNames[tabletCurrent]} eyebrow="Handbuch" toc={docToc} bind:current={tabletCurrent} crumbs={docCrumbs} nav={docNav} navValue="handbuch">
            {@render docText()}
          </DocsLayout>
        </div>
      </div>
      <div>
        <p class={[EYEBROW, 'mb-2']}>Telefon: Verzeichnis über dem Text</p>
        <div class={[frame, 'h-[44rem]']}>
          <DocsLayout form="handy" preview title={docNames[phoneCurrent]} eyebrow="Handbuch" toc={docToc} bind:current={phoneCurrent}>
            {@render docText()}
          </DocsLayout>
        </div>
      </div>
    </div>
  </div>
</Specimen>
