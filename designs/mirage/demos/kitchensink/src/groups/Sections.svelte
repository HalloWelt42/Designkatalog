<script>
  import {
    AnnouncementBar,
    FeatureMarquee,
    HeroHome,
    HeroHighlight,
    HeroLeadLink,
    HeroDeviceStage,
    HeroPlayButton,
    PageHero,
    HomeBento,
    SectionPanel,
    TintedTile,
    TileChip,
    PanelSteps,
    FeatureCards,
    LogoCloud,
    TestimonialsRow,
    TestimonialsMasonry,
    PricingSection,
    PricingInterval,
    PricingCard,
    PricingCountdown,
    PromoSpotlight,
    CtaPanel,
    FaqSection,
    DashedBorder,
  } from '@designkatalog/mirage';
  import Specimen from '../Specimen.svelte';

  const features = [
    { icon: 'bell', label: 'Mitteilungen' },
    { icon: 'flashlight', label: 'Taschenlampe' },
    { icon: 'lock', label: 'Sicherer Speicher' },
    { icon: 'location', label: 'Standort' },
    { icon: 'share', label: 'Teilen' },
    { icon: 'gallery', label: 'Galerie' },
    { icon: 'camera', label: 'Kamera' },
    { icon: 'fingerprint', label: 'Biometrie' },
    { icon: 'dialog', label: 'Dialoge' },
    { icon: 'link', label: 'Direktlinks' },
    { icon: 'haptic', label: 'Vibration' },
    { icon: 'microphone', label: 'Mikrofon' },
  ];

  const video = { href: '#', kicker: 'Neu', title: 'Kurzer Einblick', label: 'Einführungsvideo abspielen' };

  const steps = [
    { icon: 'scanner', text: 'Erster Schritt mit', code: 'befehl', tone: 'blue' },
    { icon: 'link', text: 'Zweiter Schritt verbindet die Teile', tone: 'violet' },
    { icon: 'share', text: 'Dritter Schritt teilt das Ergebnis', tone: 'cyan' },
  ];

  const featureCards = [
    { icon: 'bolt', title: 'Merkmal eins', text: 'Kurzer Hinweistext, was dieses Merkmal leistet.' },
    { icon: 'shield-halved', title: 'Merkmal zwei', text: 'Ein Satz zur Wirkung mit', code: 'beispiel' },
    { icon: 'puzzle-piece', title: 'Merkmal drei', text: 'Kurzer Hinweistext, was dieses Merkmal leistet.' },
    { icon: 'gauge-high', title: 'Merkmal vier', text: 'Ein Satz zur Wirkung, knapp und klar.' },
    { icon: 'users', title: 'Merkmal fünf', text: 'Kurzer Hinweistext, was dieses Merkmal leistet.' },
    { icon: 'life-ring', title: 'Merkmal sechs', text: 'Ein Satz zur Wirkung, knapp und klar.' },
  ];

  const logos = [
    { name: 'Partner A', shape: 'orbit', href: '#' },
    { name: 'Partner B', shape: 'stack', href: '#' },
    { name: 'Partner C', shape: 'wave', href: '#' },
    { name: 'Partner D', shape: 'hex', href: '#' },
    { name: 'Partner E', shape: 'spark', href: '#' },
    { name: 'Partner F', shape: 'bars', href: '#' },
  ];

  const quotes = [
    { quote: 'Kurzes Zitat, das die Erfahrung in einem Satz beschreibt.', name: 'Alex Beispiel', role: 'Rolle, Ort', video: '#' },
    { quote: 'Ein zweites Zitat, etwas kürzer.', name: 'Sam Muster', role: 'Rolle, Ort', video: '#' },
    { quote: 'Drittes Zitat mit klarer Aussage zum Nutzen.', name: 'Kim Vorlage', role: 'Rolle, Ort' },
  ];

  const lengths = [
    'Kurze Rückmeldung.',
    'Eine längere Rückmeldung beschreibt den Weg vom ersten Versuch bis zum fertigen Ergebnis und was dabei geholfen hat.',
    'Mittellange Rückmeldung mit einem konkreten Beispiel aus dem Alltag.',
    'Klar, schnell, verständlich.',
    'Eine Rückmeldung über mehrere Zeilen, damit das Mauerwerk unterschiedliche Höhen zeigt und die Spalten sauber auffüllt.',
    'Noch eine kurze Stimme.',
  ];
  const people = ['Alex Beispiel', 'Sam Muster', 'Kim Vorlage', 'Jo Platzhalter', 'Robin Probe', 'Mika Entwurf', 'Luca Skizze', 'Noa Fassung', 'Toni Stand', 'Eli Version', 'Pat Ablauf', 'Ari Ansicht'];
  const feedback = people.map((name, i) => ({
    quote: lengths[i % lengths.length],
    name,
    role: i % 3 === 0 ? 'Rolle' : 'Rolle, Ort',
    href: i % 4 === 0 ? '#' : undefined,
  }));

  const tierFeatures = ['Erster Vorteil der Stufe', 'Zweiter Vorteil mit etwas mehr Text', 'Dritter Vorteil', 'Vierter Vorteil'];
  const tier = {
    variant: 'tier',
    name: 'Stufe',
    price: { month: '29 €', year: '290 €' },
    unit: { month: 'pro Monat', year: 'pro Jahr' },
    saving: '58 € pro Jahr gespart',
    features: tierFeatures,
    action: { label: 'Jetzt starten', href: '#' },
  };
  const inThreeDays = Date.now() + 3 * 86400000 + 5 * 3600000;
  const tiers = [
    {
      variant: 'plain',
      name: 'Basis',
      price: { month: '0 €', year: '0 €' },
      note: 'Dauerhaft ohne Kosten.',
      features: ['Erster Vorteil', 'Zweiter Vorteil', 'Dritter Vorteil'],
      action: { label: 'Kostenlos starten', href: '#' },
    },
    {
      variant: 'featured',
      name: 'Plus',
      price: { month: '19 €', year: '190 €' },
      unit: { month: 'pro Monat', year: 'pro Jahr' },
      badge: 'Empfohlen',
      note: 'Ein Preis, voller Zugang.',
      countdown: { deadline: inThreeDays, label: 'Einführungspreis gilt noch', note: 'Einführungspreis für kurze Zeit.' },
      features: ['Alles aus Basis', 'Vierter Vorteil', 'Fünfter Vorteil', 'Sechster Vorteil'],
      action: { label: 'Plus wählen', href: '#' },
    },
    {
      variant: 'plain',
      name: 'Team',
      price: { month: '49 €', year: '490 €' },
      unit: { month: 'pro Monat', year: 'pro Jahr' },
      note: 'Für mehrere Personen.',
      features: ['Alles aus Plus', 'Gemeinsame Verwaltung', 'Bevorzugte Hilfe'],
      action: { label: 'Team anfragen', href: '#' },
    },
  ];

  let interval = $state('month');

  const faq = [
    { question: 'Erste häufige Frage?', answer: 'Kurze Antwort auf die erste Frage in einem oder zwei Sätzen.', open: true },
    { question: 'Zweite häufige Frage mit etwas längerem Wortlaut?', answer: 'Antwort mit den wichtigsten Punkten, knapp und verständlich.' },
    { question: 'Dritte Frage?', answer: 'Kurze Antwort.' },
    { question: 'Vierte Frage zum Ablauf?', answer: 'Antwort beschreibt den Ablauf in wenigen Schritten.' },
  ];
</script>

{#snippet bentoPanel()}
  <SectionPanel kicker="Überzeile" title="Abschnittstitel" lines class="items-center sm:flex-row sm:flex-wrap sm:justify-between">
    <p class="text-pretty text-gray-600 sm:max-w-75 dark:text-zinc-400">
      <span class="font-medium text-gray-700 dark:text-zinc-300">Betonter Begriff</span> und ein kurzer erklärender Text,
      der beschreibt, wie es funktioniert.
      <br /><br />
      Zweiter Absatz mit <span class="font-medium text-gray-700 dark:text-zinc-300">weiterer Betonung</span> und einem Satz
      zum Nutzen.
    </p>
    {#snippet aside()}
      <DashedBorder class="grid w-60 max-w-full place-items-center gap-2 px-2 pt-3.5 pb-4.5">
        <div class="grid w-full place-items-center rounded-lg bg-gray-200 px-2 py-6 text-xs dark:bg-gray-800">Oberfläche</div>
        <div class="grid w-full grid-cols-2 gap-2">
          <div class="grid place-items-center rounded-lg bg-purple-200 px-3 py-7 text-xs dark:bg-violet-400/60">Teil A</div>
          <div class="grid place-items-center rounded-lg bg-[#d7f7a0] px-3 py-7 text-xs dark:bg-teal-300/70">Teil B</div>
        </div>
        <div class="grid w-full place-items-center gap-1.5 rounded-lg bg-cyan-100 p-4 text-xs ring-1 ring-cyan-300 dark:bg-cyan-400/20 dark:ring-cyan-300/40">Grundlage</div>
      </DashedBorder>
    {/snippet}
  </SectionPanel>
{/snippet}

{#snippet bentoTiles()}
  <TintedTile tone="yellow" icon="bolt" title="Kacheltitel" subtitle="Kurzer Untertitel" />
  <TintedTile tone="lime" icon="feather" title="Kacheltitel" subtitle="Kurzer Untertitel" />
{/snippet}

{#snippet bentoWide()}
  <TintedTile tone="indigo" title="Breite Kachel" subtitle="Untertitel mit etwas mehr Text">
    <TileChip href="#" icon="code" label="Werkzeug" />
    <TileChip href="#" icon="flask" label="Prüfen" />
    <TileChip href="#" icon="palette" label="Gestalten" />
    <TileChip href="#" icon="database" label="Daten" />
  </TintedTile>
{/snippet}

{#snippet bentoSteps()}
  <SectionPanel size="md" kicker="Überzeile" title="In drei Schritten" reveal={{ x: -10 }}>
    <PanelSteps items={steps} class="" />
  </SectionPanel>
{/snippet}

{#snippet bentoAside()}
  <TintedTile tone="olive" kicker="Überzeile" title="Was ist möglich?" text="Kurzer Text, der die Möglichkeiten in einem Satz zusammenfasst.">
    <TileChip duo="chart" label="Auswertung" />
    <TileChip duo="network" label="Vernetzung" />
    <TileChip duo="battery" label="Ausdauer" />
    <TileChip duo="scanner" label="Erfassung" />
  </TintedTile>
{/snippet}

<Specimen id="mirage/announcement-bar" bleed>
  <div class="space-y-px">
    <AnnouncementBar href="#" chip="Aktion">
      <b>Titel:</b> kurzer Hinweistext mit <b>Hervorhebung</b>
    </AnnouncementBar>
    <AnnouncementBar href="#">
      Hinweis ohne Chip, <b>nur Text</b> und Pfeil
    </AnnouncementBar>
  </div>
</Specimen>

<Specimen id="mirage/feature-marquee-vertical">
  <div class="flex justify-center">
    <FeatureMarquee items={features} orientation="vertical" class="w-56" />
  </div>
</Specimen>

<Specimen id="mirage/feature-marquee-horizontal">
  <FeatureMarquee items={features} orientation="horizontal" />
</Specimen>

<Specimen id="mirage/hero-home">
  <HeroHome {features} {video} windowTitle="Meine App">
    {#snippet title()}
      Titel mit <HeroHighlight>Akzent</HeroHighlight> bauen
    {/snippet}
    {#snippet lead()}
      Kurzer Einleitungstext mit <HeroLeadLink href="#">Verweis</HeroLeadLink> und
      <HeroLeadLink href="#">zweitem Verweis</HeroLeadLink> zu
      <span class="text-gray-900 dark:text-white">betonten Wörtern</span>.
      <br class="hidden md:block" />
      Ein zweiter Satz beschreibt den Nutzen in wenigen Worten.
    {/snippet}
  </HeroHome>
</Specimen>

<Specimen id="mirage/hero-device-stage">
  <div class="rounded-2xl bg-gradient-to-t from-[#E0E5EB] to-[#F9F9F9] px-5 py-8 dark:from-slate-950 dark:to-slate-900">
    <HeroDeviceStage windowTitle="Fenstertitel" />
  </div>
</Specimen>

<Specimen id="mirage/hero-play-button">
  <div class="flex flex-wrap items-center gap-10">
    <div class="group grid size-28 place-items-center rounded-2xl bg-gradient-to-br from-cyan-200 via-slate-300 to-indigo-300 dark:from-cyan-900 dark:via-slate-800 dark:to-indigo-900">
      <HeroPlayButton size="sm" href="#" label="Video abspielen" />
    </div>
    <a href="#video" class="group relative block aspect-[7/4] w-56 rounded-2xl bg-gradient-to-br from-cyan-200 via-slate-300 to-indigo-300 dark:from-cyan-900 dark:via-slate-800 dark:to-indigo-900" aria-label="Video abspielen">
      <HeroPlayButton size="lg" />
    </a>
  </div>
</Specimen>

<Specimen id="mirage/page-hero">
  <div class="space-y-16 py-6">
    <PageHero
      icon="puzzle-piece"
      title="Ein Titel mit"
      accent="Akzent"
      strong="und Abschluss"
      lead="Kurzer Einleitungstext, der in einem oder zwei Sätzen beschreibt, worum es auf dieser Seite geht."
      primary={{ label: 'Hauptaktion', href: '#' }}
      secondary={{ label: 'Mehr erfahren', href: '#' }}
    />
    <PageHero
      icon="star"
      tile="amber"
      glow="soft-blue"
      title="Variante mit"
      accent="Leuchtfleck"
      lead="Hinter dem Kopf liegt ein weicher Leuchtfleck."
      primary={{ label: 'Hauptaktion', href: '#' }}
    />
  </div>
</Specimen>

<Specimen id="mirage/page-hero-gradient">
  <div class="grid grid-cols-1 gap-16 py-6 lg:grid-cols-2">
    <PageHero variant="gradient" lines={['Erste Zeile', 'Zweite Zeile']} tone="blue" glow="soft-blue" lead="Kurzer Einleitungstext unter dem Verlaufstitel." />
    <PageHero variant="gradient" lines={['Erste Zeile', 'Zweite Zeile']} tone="purple" glow="soft-purple" lead="Warme Variante mit sechs Tönen in der Farbleiter." />
  </div>
</Specimen>

<Specimen id="mirage/home-bento">
  <div class="space-y-10">
    <HomeBento layout="split" panel={bentoPanel} tiles={bentoTiles} wide={bentoWide} steps={bentoSteps} aside={bentoAside} />
    <div>
      <p class="mb-3 text-sm font-medium text-gray-500 dark:text-zinc-400">layout="stack"</p>
      <HomeBento layout="stack" panel={bentoPanel} tiles={bentoTiles} wide={bentoWide} />
    </div>
  </div>
</Specimen>

<Specimen id="mirage/section-panel">
  <div class="grid grid-cols-1 gap-5 lg:grid-cols-2">
    <SectionPanel kicker="Überzeile" title="Panel mit Raster" lines>
      <p class="text-gray-600 dark:text-zinc-400">Inhalt des Panels mit Zeichenblatt-Raster dahinter.</p>
    </SectionPanel>
    <SectionPanel size="md" kicker="Überzeile" title="Panel schlicht">
      <p class="text-gray-600 dark:text-zinc-400">Inhalt ohne Dekor.</p>
    </SectionPanel>
  </div>
</Specimen>

<Specimen id="mirage/tinted-tile">
  <div class="grid grid-cols-1 gap-5 sm:grid-cols-2">
    <TintedTile tone="yellow" icon="bolt" title="Gelb" subtitle="Kommt von oben" />
    <TintedTile tone="lime" icon="feather" title="Limette" subtitle="Kommt von unten" />
    <TintedTile tone="indigo" title="Indigo breit" subtitle="Mit Chips">
      <TileChip href="#" icon="code" label="Werkzeug" />
      <TileChip href="#" icon="flask" label="Prüfen" />
    </TintedTile>
    <TintedTile tone="olive" kicker="Überzeile" title="Oliv" text="Einfarbig mit Deko-Kreis oben rechts.">
      <TileChip duo="chart" label="Auswertung" />
      <TileChip duo="network" label="Vernetzung" />
    </TintedTile>
  </div>
</Specimen>

<Specimen id="mirage/tile-chip">
  <div class="flex flex-wrap items-center gap-3">
    <TileChip href="#" icon="code" label="Als Link" />
    <TileChip href="#" icon="palette" label="Zweiter Link" />
    <div class="icon-duo flex flex-wrap gap-3">
      <TileChip duo="chart" label="Ruhig mit Duoton" />
      <TileChip icon="leaf" label="Ruhig mit Symbol" />
    </div>
  </div>
</Specimen>

<Specimen id="mirage/panel-steps">
  <div class="max-w-lg rounded-2xl bg-gray-200/60 p-8 dark:bg-mirage">
    <PanelSteps items={steps} class="" />
  </div>
</Specimen>

<Specimen id="mirage/feature-cards">
  <FeatureCards items={featureCards} />
</Specimen>

<Specimen id="mirage/logo-cloud">
  <LogoCloud title="Unterstützt von" {logos} link={{ label: 'Partner werden', href: '#' }} class="my-6" />
</Specimen>

<Specimen id="mirage/testimonials-row">
  <TestimonialsRow items={quotes} class="" />
</Specimen>

<Specimen id="mirage/testimonials-masonry">
  <TestimonialsMasonry title="Was andere sagen" items={feedback} class="">
    {#snippet subtitle()}
      Aus der <a href="#sammlung" class="text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300">Sammlung</a>
    {/snippet}
  </TestimonialsMasonry>
</Specimen>

<Specimen id="mirage/pricing-section">
  <div class="space-y-20 py-6">
    <PricingSection kicker="Überzeile" title="Eine Stufe" subtitle="Ein Abo, alles enthalten. Jederzeit kündbar." tiers={[tier]} saving="2 Monate frei" class="mx-auto max-w-2xl" />
    <PricingSection title="Mehrere Stufen" subtitle="Hervorgehobene Stufe mit Countdown." {tiers} bind:interval saving="-16 %" />
    <p class="text-center text-sm text-gray-500 dark:text-zinc-400">Gewählt: {interval === 'month' ? 'Monat' : 'Jahr'}</p>
  </div>
</Specimen>

<Specimen id="mirage/pricing-interval">
  <div class="flex flex-wrap items-center gap-8">
    <PricingInterval saving="-16 %" />
    <PricingInterval value="year" labels={{ month: 'Monat', year: 'Jahr' }} />
  </div>
</Specimen>

<Specimen id="mirage/pricing-tier">
  <div class="grid grid-cols-1 gap-6 md:grid-cols-2">
    <PricingCard {...tier} interval="month" />
    <PricingCard {...tier} interval="year" />
  </div>
</Specimen>

<Specimen id="mirage/pricing-card-featured">
  <div class="grid grid-cols-1 gap-6 md:grid-cols-2">
    <PricingCard {...tiers[1]} />
    <PricingCard
      {...tiers[1]}
      countdown={{ deadline: Date.now() - 1000, label: 'Einführungspreis gilt noch' }}
      note="Countdown abgelaufen: ohne Eckmarke, mit Hinweis."
    />
  </div>
</Specimen>

<Specimen id="mirage/pricing-countdown">
  <PricingCountdown deadline={inThreeDays} label="Preis gilt noch" />
</Specimen>

<Specimen id="mirage/promo-spotlight">
  <div class="grid grid-cols-1 gap-6 xl:grid-cols-2">
    <PromoSpotlight
      badge="Neu"
      title="Ein Werbetitel für"
      accent="das Besondere"
      text="Kurzer Text zum Angebot in einem Satz."
      action={{ label: 'Ansehen', href: '#' }}
    />
    <PromoSpotlight
      badge="Neu"
      title="Mit buntem"
      accent="Verlaufsrahmen"
      text='frame="gradient" zeichnet den Rahmen farbig.'
      action={{ label: 'Ansehen', href: '#' }}
      frame="gradient"
    />
  </div>
</Specimen>

<Specimen id="mirage/cta-panel">
  <CtaPanel
    title="Bereit für den nächsten Schritt?"
    text="Kurzer Aufruf in einem Satz, was als Nächstes passiert."
    primary={{ label: 'Hauptaktion', href: '#' }}
    secondary={{ label: 'Kontakt', href: '#' }}
  />
</Specimen>

<Specimen id="mirage/cta-panel-tinted">
  <CtaPanel tone="tinted" title="Getönte Aufrufbox" text="Kurzer Aufruf mit blauer Pille." primary={{ label: 'Loslegen', href: '#' }} />
</Specimen>

<Specimen id="mirage/faq-section">
  <FaqSection title="Häufige Fragen" items={faq} class="py-6" />
</Specimen>
