<script>
  import { Bild } from '@designkatalog/demo-kit';
  import { bildFuer } from '@designkatalog/demo-content';
  import {
    Card,
    CardTinted,
    CardFeature,
    CardGradientBorder,
    CardSpotlight,
    CardCorners,
    TestimonialCard,
    CardPartner,
    PartnerSlot,
    CardLime,
    StepList,
    CardBlog,
    CardExtension,
    CardBanner,
    CardCta,
    CardChecklist,
    MediaObject,
    Stat,
    CardCompare,
    CardTile,
    BarChart,
    CardAudience,
    CardPerson,
    CardSupport,
    CardHint,
    CardAd,
    Carousel,
    CardShowcase,
    CardPhoto,
    CardAsset,
    WindowMockup,
    Badge,
    LiveDot,
    Chip,
    Avatar,
    AvatarGroup,
    ListGroup,
    Accordion,
    Collapse,
    MetaPanel,
    CardArrow,
    SparkleStar,
    LogoMark,
    DeviceSketch,
    Code,
    Icon,
  } from '@designkatalog/mirage';
  import Specimen from '../Specimen.svelte';

  const page = 'rounded-2xl bg-white p-6 dark:bg-night';
  const text = 'Kurzer Hinweistext, der beschreibt, worum es geht.';
  const people = [
    { name: 'Alex Berg', tone: 'indigo' },
    { name: 'Kim Lorenz', tone: 'emerald' },
    { name: 'Robin Sommer', tone: 'cyan' },
    { name: 'Sascha Winter', tone: 'amber' },
    { name: 'Jo Hartmann', tone: 'rose' },
    { name: 'Mika Brandt', tone: 'slate' },
  ];

  let chips = $state(['Auswahl eins', 'Auswahl zwei', 'Auswahl drei']);
  let accordionOpen = $state([0]);
  let collapseOpen = $state(false);
  let folie = $state(0);
</script>

<Specimen id="mirage/card">
  <div class="grid grid-cols-1 gap-4 md:grid-cols-3">
    <Card title="Titel">
      <p class="mt-2 text-sm leading-relaxed text-gray-600 dark:text-slate-400">{text}</p>
    </Card>
    <Card center icon="bolt" title="Zentriert mit Icon">
      <p class="mt-2 text-sm text-gray-600 dark:text-zinc-400">{text}</p>
    </Card>
    <Card href="#" title="Als Link">
      <p class="mt-2 text-sm text-gray-600 dark:text-zinc-400">Beim Überfahren heller mit feinem Ring, Tastaturfokus sichtbar.</p>
    </Card>
  </div>
</Specimen>

<Specimen id="mirage/card-panel">
  <div class={page}>
    <Card variant="panel" eyebrow="Überzeile" title="Abschnittstitel im Panel">
      <div class="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
        <Card variant="inset"><p class="text-sm text-gray-600 dark:text-zinc-400">{text}</p></Card>
        <Card variant="inset"><p class="text-sm text-gray-600 dark:text-zinc-400">{text}</p></Card>
      </div>
    </Card>
  </div>
</Specimen>

<Specimen id="mirage/card-deep">
  <div class={page}>
    <Card variant="deep" title="Formular oder Infokasten">
      <p class="mt-2 text-gray-600 dark:text-gray-400">{text}</p>
    </Card>
  </div>
</Specimen>

<Specimen id="mirage/card-bordered">
  <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
    <Card variant="bordered" title="Mit Rahmen"><p class="mt-2 text-sm text-gray-600 dark:text-gray-400">{text}</p></Card>
    <Card variant="bordered" href="#" title="Mit Rahmen als Link"><p class="mt-2 text-sm text-gray-600 dark:text-gray-400">Rahmen indigo und Schatten beim Überfahren.</p></Card>
  </div>
</Specimen>

<Specimen id="mirage/card-inset">
  <Card variant="panel" padding="lg">
    <div class="grid grid-cols-1 gap-3 sm:grid-cols-3">
      <Card variant="inset">Innenfläche</Card>
      <Card variant="inset" href="#">Als Link</Card>
      <Card variant="inset" padding="md">Größerer Abstand</Card>
    </div>
  </Card>
</Specimen>

<Specimen id="mirage/card-tinted">
  <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
    <CardTinted tone="yellow" icon="sun" title="Gelb" subtitle="Untertitel der Kachel" />
    <CardTinted tone="lime" icon="leaf" title="Limette" subtitle="Untertitel der Kachel" />
    <CardTinted tone="indigo" icon="layer-group" title="Indigo" subtitle="Untertitel der Kachel" />
    <CardTinted tone="olive" eyebrow="Überzeile" title="Oliv" subtitle="Einfarbig mit Deko-Kreis" />
  </div>
</Specimen>

<Specimen id="mirage/card-feature">
  <div class="grid grid-cols-1 gap-x-8 gap-y-12 pt-6 md:grid-cols-2 lg:grid-cols-3">
    <CardFeature icon="bolt" title="Schnell">Kurzer Text mit <Code variant="plain">befehl</Code> darin.</CardFeature>
    <CardFeature icon="shield-halved" title="Sicher">{text}</CardFeature>
    <CardFeature icon="puzzle-piece" title="Erweiterbar">{text}</CardFeature>
  </div>
</Specimen>

<Specimen id="mirage/card-gradient-border">
  <div class="grid grid-cols-1 gap-4 lg:grid-cols-3">
    <CardGradientBorder tone="blue" badge="Neu" badgeIcon="bolt" tags={['A', 'B']} title="Produkt Blau" subtitle="Untertitel" text={text} items={['Merkmal eins', 'Merkmal zwei']} linkLabel="Mehr erfahren" />
    <CardGradientBorder tone="emerald" badge="Live" title="Produkt Smaragd" subtitle="Untertitel" text={text} items={['Merkmal eins', 'Merkmal zwei']} linkLabel="Mehr erfahren" />
    <CardGradientBorder tone="sky" badge="Vorschau" badgeIcon="eye" title="Produkt Himmel" subtitle="Untertitel" text={text} items={['Merkmal eins', 'Merkmal zwei']} linkLabel="Mehr erfahren" />
  </div>
</Specimen>

<Specimen id="mirage/card-spotlight">
  <div class="grid grid-cols-1 gap-4 lg:grid-cols-2">
    <CardSpotlight badge="Marke" title="Erste Titelzeile" highlight="Zeile im Verlauf" text="Lead-Text des Werbeblocks." action="Aktion" />
    <CardSpotlight frame badge="Mit Rahmen" title="Erste Titelzeile" highlight="Zeile im Verlauf" text="Mit gezeichnetem Verlaufsrahmen." action="Aktion" />
  </div>
</Specimen>

<Specimen id="mirage/card-corners">
  <div class="relative h-40 rounded-2xl bg-white dark:bg-slate-950"><CardCorners /></div>
</Specimen>

<Specimen id="mirage/card-testimonial">
  <div class="grid grid-cols-1 gap-4 md:grid-cols-3">
    <TestimonialCard name="Alex Berg" role="Rolle, Ort" video="#">Zitat der Bewertung in zwei bis drei kurzen Sätzen. Sagt, was gefallen hat.</TestimonialCard>
    <TestimonialCard name="Kim Lorenz" role="Rolle, Ort" tone="emerald">Zitat der Bewertung in zwei bis drei kurzen Sätzen.</TestimonialCard>
    <TestimonialCard name="Robin Sommer" role="Rolle" tone="cyan">Kurzes Zitat.</TestimonialCard>
  </div>
</Specimen>

<Specimen id="mirage/card-feedback">
  <div class="columns-1 gap-4 sm:columns-2 lg:columns-4">
    {#each people as person, i (person.name)}
      <TestimonialCard variant="feedback" name={person.name} tone={person.tone} role="Rolle" href={i % 2 ? '#' : ''}>
        {i % 3 === 0 ? 'Längere Rückmeldung mit mehreren Sätzen, damit das Mauerwerk unterschiedlich hohe Karten zeigt. Noch ein Satz.' : 'Kurze Rückmeldung.'}
      </TestimonialCard>
    {/each}
  </div>
</Specimen>

<Specimen id="mirage/logo-mark">
  <div class="flex flex-wrap items-center gap-8 text-gray-700 dark:text-gray-300">
    <LogoMark label="Partner" />
    <LogoMark label="Zweiter" class="text-indigo-500" />
    <LogoMark label="Dritter" class="text-emerald-600 dark:text-emerald-400" />
  </div>
</Specimen>

<Specimen id="mirage/card-partner">
  <Card variant="panel" padding="lg">
    <div class="grid grid-cols-1 gap-5 md:grid-cols-2">
      <CardPartner title="Partner eins">{text}</CardPartner>
      <CardPartner title="Partner zwei">{text}</CardPartner>
    </div>
  </Card>
</Specimen>

<Specimen id="mirage/card-partner-slot">
  <div class="mx-auto max-w-56">
    <PartnerSlot name="Partner" caption="Unterschrift" moreLabel="Partner werden" />
  </div>
</Specimen>

<Specimen id="mirage/sponsor-slot">
  <div class="mx-auto max-w-56">
    <PartnerSlot variant="sponsor" name="Sponsor" divider moreLabel="Alle Förderer" />
  </div>
</Specimen>

<Specimen id="mirage/card-lime">
  <div class="grid grid-cols-1 gap-4 lg:grid-cols-2">
    <CardLime title="Titel des Kastens" action="Aktion">{text}</CardLime>
    <CardLime title="Ohne Taste">{text}</CardLime>
  </div>
</Specimen>

<Specimen id="mirage/list-steps">
  <Card variant="panel" padding="lg">
    <StepList
      steps={[
        { icon: 'link', text: 'Ersten Schritt ausführen' },
        { icon: 'lock', text: 'Zweiten Schritt ausführen' },
        { icon: 'bell', text: 'Dritten Schritt ausführen' },
      ]}
    />
  </Card>
</Specimen>

<Specimen id="mirage/card-blog">
  <div class="grid grid-cols-1 gap-5 md:grid-cols-2">
    <CardBlog title="Titel des Beitrags über zwei Zeilen hinweg" date="12.03.2026" datetime="2026-03-12" tone="violet">
      {#snippet cover()}<Bild bild={bildFuer('b2')} />{/snippet}
      {text} Noch ein Satz für den Teaser.
    </CardBlog>
    <CardBlog title="Ohne Titelbild" date="02.02.2026" image={false}>{text}</CardBlog>
  </div>
</Specimen>

<Specimen id="mirage/card-extension">
  <div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
    <CardExtension
      title="Erweiterung"
      pkg="paket/erweiterung"
      statuses={[{ label: 'Geprüft', tone: 'success' }, { label: 'Neu', tone: 'neutral' }]}
      tags={[{ label: 'Mobil', icon: 'mobile-screen' }, { label: 'Desktop', icon: 'desktop' }]}
      action="Ansehen"
      rating={4.8}
      count={120}>{text}</CardExtension
    >
    <CardExtension title="Zweite Erweiterung" tone="blue" icon="camera" pkg="paket/kamera" statuses={[{ label: 'Rabatt', tone: 'discount' }]} action="Ansehen">{text}</CardExtension>
    <CardExtension title="Dritte" tone="pink" icon="bell" pkg="paket/glocke" rating={4.2}>{text}</CardExtension>
  </div>
</Specimen>

<Specimen id="mirage/card-bundle">
  <div class="max-w-sm">
    <CardExtension variant="bundle" icon="box" title="Paket" statuses={[{ label: 'Paket', tone: 'package' }]} price="49 €" oldPrice="79 €">{text}</CardExtension>
  </div>
</Specimen>

<Specimen id="mirage/card-banner">
  <CardBanner title="Titel des Banners" action="Aktion">{text}</CardBanner>
</Specimen>

<Specimen id="mirage/card-banner-violet">
  <CardBanner variant="violet" title="Titel des Banners" items={['Vorteil eins', 'Vorteil zwei', 'Vorteil drei', 'Vorteil vier']} action="Aktion">{text}</CardBanner>
</Specimen>

<Specimen id="mirage/card-banner-amber">
  <CardBanner variant="amber" title="Titel des Kastens" action="Aktion">{text}</CardBanner>
</Specimen>

<Specimen id="mirage/card-cta">
  <div class={page}>
    <CardCta title="Bereit für den nächsten Schritt?">
      {text}
      {#snippet actions()}
        <a href="#top" class="flex w-full max-w-56 items-center justify-center gap-2.5 rounded-xl bg-zinc-800 px-6 py-4 text-white transition duration-200 hover:bg-zinc-900 dark:bg-indigo-700/80 dark:hover:bg-indigo-900">Aktion</a>
        <a href="#top" class="flex w-full max-w-56 items-center justify-center gap-2.5 rounded-xl bg-gray-200 px-6 py-4 text-gray-800 transition duration-200 hover:bg-gray-300/80 dark:bg-slate-700/30 dark:text-white dark:hover:bg-slate-700/40">Zweite Aktion</a>
      {/snippet}
    </CardCta>
  </div>
</Specimen>

<Specimen id="mirage/card-cta-sky">
  <CardCta variant="sky" title="Titel der Aufrufbox">{text}</CardCta>
</Specimen>

<Specimen id="mirage/media-object">
  <div class="grid grid-cols-1 gap-6 md:grid-cols-2">
    <MediaObject tile="mint" title="Mint klein">{text}</MediaObject>
    <MediaObject tile="lime" icon="check" title="Limette">{text}</MediaObject>
    <MediaObject tile="white" icon="envelope" size="md" title="Weißer Kreis">{text}</MediaObject>
    <MediaObject tile="soft" icon="gear" size="lg" title="Grau groß">{text}</MediaObject>
    <MediaObject title="Mit eigenem Medium">
      {#snippet media()}<Avatar name="Alex Berg" />{/snippet}
      {text}
    </MediaObject>
  </div>
</Specimen>

<Specimen id="mirage/card-checklist">
  <div class={page}>
    <CardChecklist
      title="Was enthalten ist"
      items={[
        { title: 'Erster Punkt', text: text },
        { title: 'Zweiter Punkt', text: text },
        { title: 'Dritter Punkt', text: text },
      ]}
    />
  </div>
</Specimen>

<Specimen id="mirage/stat">
  <div class="grid grid-cols-2 gap-4 lg:grid-cols-4">
    <Stat value="120" label="Bezeichnung" />
    <Stat value="98 %" label="Bezeichnung" />
    <Stat value="24" label="Bezeichnung" />
    <Stat value="7" label="Bezeichnung" />
  </div>
</Specimen>

<Specimen id="mirage/stat-emerald">
  <div class="grid grid-cols-1 gap-4 sm:grid-cols-2"><Stat variant="emerald" value="3x" label="Grüne Kennzahl" /><Stat variant="gray" value="1x" label="Gegenpart" /></div>
</Specimen>

<Specimen id="mirage/stat-gray">
  <div class="max-w-xs"><Stat variant="gray" value="42" label="Graue Kennzahl" /></div>
</Specimen>

<Specimen id="mirage/card-compare">
  <div class="grid grid-cols-1 gap-6 lg:grid-cols-2">
    <CardCompare title="Mit dieser Lösung" items={['Vorteil eins', 'Vorteil zwei', 'Vorteil drei']}>{text}</CardCompare>
    <CardCompare variant="neutral" title="Ohne" items={['Punkt eins', 'Punkt zwei', 'Punkt drei']}>{text}</CardCompare>
  </div>
</Specimen>

<Specimen id="mirage/card-compare-neutral">
  <div class="max-w-md"><CardCompare variant="neutral" title="Neutrale Seite" items={['Punkt eins', 'Punkt zwei']} /></div>
</Specimen>

<Specimen id="mirage/card-compare-code">
  <div class="max-w-lg"><CardCompare variant="code" title="Befehle" commands={['paket installieren', 'paket starten']} code={'einstellung = wert\nnoch = eins'}>{text}</CardCompare></div>
</Specimen>

<Specimen id="mirage/card-tile">
  <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
    <CardTile icon="bolt" title="Merkmal">{text}</CardTile>
    <CardTile icon="lock" title="Als Link" href="#">{text}</CardTile>
    <CardTile title="Ohne Icon">{text}</CardTile>
  </div>
</Specimen>

<Specimen id="mirage/bar-chart">
  <div class="grid grid-cols-1 gap-8 lg:grid-cols-2">
    <BarChart
      title="Diagrammtitel"
      caption="Kleinere Werte sind besser"
      rows={[
        { label: 'Eigene Lösung', value: 92, display: '92 %', highlight: true },
        { label: 'Variante B', value: 64 },
        { label: 'Variante C', value: 41 },
      ]}
    />
    <BarChart title="Zweites Diagramm" rows={[{ label: 'Eins', value: 30, highlight: true }, { label: 'Zwei', value: 80 }]} />
  </div>
</Specimen>

<Specimen id="mirage/card-audience">
  <div class="grid grid-cols-1 gap-6 lg:grid-cols-3">
    <CardAudience tone="emerald" icon="user" title="Zielgruppe eins">{text}</CardAudience>
    <CardAudience tone="violet" icon="users" title="Zielgruppe zwei">{text}</CardAudience>
    <CardAudience tone="sky" icon="building" title="Zielgruppe drei">{text}</CardAudience>
  </div>
</Specimen>

<Specimen id="mirage/card-person">
  <CardPerson name="Alex Berg" role="Rolle">Kurze Beschreibung der Person in zwei Sätzen. Was sie macht und wofür sie steht.</CardPerson>
</Specimen>

<Specimen id="mirage/card-person-small">
  <div class="grid grid-cols-1 gap-4 sm:grid-cols-3">
    <CardPerson variant="small" name="Kim Lorenz" role="Rolle" tone="indigo" />
    <CardPerson variant="small" name="Robin Sommer" role="Rolle" tone="cyan" />
    <CardPerson variant="small" name="Sascha Winter" role="Rolle" tone="amber" />
  </div>
</Specimen>

<Specimen id="mirage/card-person-team">
  <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
    <CardPerson variant="team" name="Jo Hartmann" role="Rolle" tone="rose" links={[{ icon: 'envelope', label: 'E-Mail schreiben', href: '#' }, { icon: 'globe', label: 'Webseite', href: '#web' }]}>{text}</CardPerson>
    <CardPerson variant="team" name="Mika Brandt" role="Rolle" tone="slate" />
  </div>
</Specimen>

<Specimen id="mirage/card-support">
  <div class="grid w-full grid-cols-1 gap-8 md:grid-cols-3">
    <CardSupport icon="book" title="Anleitung">{text}</CardSupport>
    <CardSupport icon="comments" title="Fragen" tilt="left">{text}</CardSupport>
    <CardSupport icon="envelope" title="Kontakt">{text}</CardSupport>
  </div>
</Specimen>

<Specimen id="mirage/card-hint-warm">
  <CardHint variant="warm" title="Hinweis">{text}</CardHint>
</Specimen>

<Specimen id="mirage/card-hint-violet">
  <CardHint variant="violet" icon="headset" title="Persönliche Hilfe">{text}</CardHint>
</Specimen>

<Specimen id="mirage/card-hint-plain">
  <CardHint variant="plain" title="Fußhinweis">{text}</CardHint>
</Specimen>

<Specimen id="mirage/device-sketch">
  <div class="flex justify-center"><DeviceSketch class="w-64" /></div>
</Specimen>

<Specimen id="mirage/card-ad">
  <div class="mx-auto max-w-52"><CardAd title="Titel der Anzeige">{text}</CardAd></div>
</Specimen>

<Specimen id="mirage/card-ad-gradient">
  <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
    <CardAd variant="gradient" tone="sky" icon="rocket" title="Himmel" action="Ansehen">Kurzer Text.</CardAd>
    <CardAd variant="gradient" tone="purple" icon="wand-magic-sparkles" title="Lila" action="Ansehen">Kurzer Text.</CardAd>
    <CardAd variant="gradient" tone="amber" icon="star" title="Bernstein" action="Ansehen">Kurzer Text.</CardAd>
    <CardAd variant="gradient" tone="emerald" icon="leaf" title="Smaragd" action="Ansehen">Kurzer Text.</CardAd>
  </div>
</Specimen>

<Specimen id="mirage/carousel">
  <div class="mx-auto max-w-xl space-y-3">
    <Carousel
      bind:index={folie}
      class="rounded-2xl"
      slides={[
        { label: 'Ansicht eins', tone: 'violet' },
        { label: 'Ansicht zwei', tone: 'cyan' },
        { label: 'Ansicht drei', tone: 'amber' },
      ]}
    >
      {#snippet slide(_, i)}<Bild bild={bildFuer(['v1', 'v3', 'v5'][i])} />{/snippet}
    </Carousel>
    <p class="text-center text-sm text-gray-500 dark:text-zinc-400">Folie {folie + 1} von 3 · Pfeiltasten auf der Bildfläche</p>
  </div>
</Specimen>

<Specimen id="mirage/card-showcase">
  <div class="grid grid-cols-1 gap-8 md:grid-cols-2">
    <CardShowcase
      title="Projektname"
      category="Kategorie"
      badge="Empfohlen"
      slides={[
        { label: 'Ansicht eins', tone: 'sky' },
        { label: 'Ansicht zwei', tone: 'violet' },
      ]}
      action="Ansehen"
    >
      {#snippet slide(_, i)}<Bild bild={bildFuer(['g2', 'g7'][i])} />{/snippet}
      {text}
    </CardShowcase>
    <CardShowcase title="Ohne Marke" tone="emerald" slides={[{ label: 'Einzige Ansicht', tone: 'emerald' }]}>{text}</CardShowcase>
  </div>
</Specimen>

<Specimen id="mirage/card-photo">
  <div class="columns-2 gap-3 sm:columns-4">
    <CardPhoto title="Titel" caption="Ort" tone="violet" href="#">
      {#snippet cover()}<Bild bild={bildFuer('s4-1')} />{/snippet}
    </CardPhoto>
    <CardPhoto title="Quadrat" ratio="square" tone="cyan">
      {#snippet cover()}<Bild bild={bildFuer('s4-2')} />{/snippet}
    </CardPhoto>
    <CardPhoto title="Hervorgehoben" highlight tone="sky" href="#">
      {#snippet cover()}<Bild bild={bildFuer('s1')} />{/snippet}
    </CardPhoto>
    <CardPhoto title="Lädt" loading />
  </div>
</Specimen>

<Specimen id="mirage/card-asset">
  <div class="mx-auto flex max-w-md flex-col gap-10">
    <CardAsset name="Zeichen" surface="light" />
    <CardAsset name="Zeichen" surface="dark" />
  </div>
</Specimen>

<Specimen id="mirage/window-mockup">
  <WindowMockup title="Fenstertitel">
    <div class="h-3 w-1/2 rounded-full bg-gray-300 dark:bg-slate-700"></div>
    <div class="h-3 w-3/4 rounded-full bg-gray-300 dark:bg-slate-700"></div>
    <div class="h-16 rounded-lg bg-gray-200 dark:bg-slate-800"></div>
  </WindowMockup>
</Specimen>

<Specimen id="mirage/badge-new">
  <div class="flex items-center gap-2 text-sm"><span>Eintrag</span><Badge variant="new">Neu</Badge></div>
</Specimen>

<Specimen id="mirage/badge-tinted">
  <div class="flex flex-wrap gap-2">
    <Badge variant="tinted" tone="blue" icon="bolt">Blau</Badge>
    <Badge variant="tinted" tone="emerald" icon="leaf">Smaragd</Badge>
    <Badge variant="tinted" tone="sky" icon="cloud">Himmel</Badge>
  </div>
</Specimen>

<Specimen id="mirage/badge-neutral">
  <div class="flex gap-2"><Badge variant="neutral">A</Badge><Badge variant="neutral">B</Badge></div>
</Specimen>

<Specimen id="mirage/badge-status">
  <div class="flex flex-wrap gap-2">
    <Badge variant="status" tone="neutral">Neutral</Badge>
    <Badge variant="status" tone="success">Geprüft</Badge>
    <Badge variant="status" tone="package">Paket</Badge>
    <Badge variant="status" tone="discount">Rabatt</Badge>
  </div>
</Specimen>

<Specimen id="mirage/badge-tag">
  <div class="flex flex-wrap items-center gap-2">
    <Badge variant="tag" icon="mobile-screen">Mobil</Badge>
    <Badge variant="tag" icon="desktop">Desktop</Badge>
    <Badge variant="tag" size="lg" icon="mobile-screen">Groß</Badge>
  </div>
</Specimen>

<Specimen id="mirage/badge-gradient">
  <Badge variant="gradient"><Icon name="heart" class="text-[0.875rem]" />Verlaufsmarke</Badge>
</Specimen>

<Specimen id="mirage/badge-glass">
  <div class="rounded-2xl bg-gradient-to-br from-sky-500 via-indigo-500 to-purple-600 p-6"><Badge variant="glass" icon="star">Glas</Badge></div>
</Specimen>

<Specimen id="mirage/badge-highlight">
  <Badge variant="highlight">Empfohlen</Badge>
</Specimen>

<Specimen id="mirage/badge-category">
  <Badge variant="category" icon="tag">Kategorie</Badge>
</Specimen>

<Specimen id="mirage/badge-savings">
  <div class="inline-flex items-center gap-1 rounded-full bg-gray-100 p-1 dark:bg-mirage">
    <span class="rounded-full px-5 py-2 text-sm font-medium text-zinc-500">Monat</span>
    <span class="relative rounded-full bg-white px-5 py-2 text-sm font-medium text-black shadow-sm dark:bg-zinc-700 dark:text-white">Jahr<Badge variant="savings">-20 %</Badge></span>
  </div>
</Specimen>

<Specimen id="mirage/badge-live">
  <Badge variant="live">Läuft gerade</Badge>
</Specimen>

<Specimen id="mirage/badge-plan">
  <h3 class="text-3xl font-semibold">Plan <Badge variant="plan">Stufe</Badge></h3>
</Specimen>

<Specimen id="mirage/badge-dashed">
  <Badge variant="dashed">Noch offen</Badge>
</Specimen>

<Specimen id="mirage/live-dot">
  <div class="flex items-center gap-2 text-sm"><LiveDot label="Aktiv" /> Aktiv</div>
</Specimen>

<Specimen id="mirage/chip-link">
  <div class="flex flex-wrap gap-3 rounded-2xl bg-gray-200/60 p-6 dark:bg-mirage">
    <Chip icon="camera">Kamera</Chip>
    <Chip icon="bell">Glocke</Chip>
    <Chip icon="lock">Schloss</Chip>
  </div>
</Specimen>

<Specimen id="mirage/chip-static">
  <div class="flex flex-wrap gap-3 rounded-2xl bg-gray-200/60 p-6 dark:bg-mirage">
    <Chip variant="static" icon="location-dot">Standort</Chip>
    <Chip variant="static" icon="fingerprint">Biometrie</Chip>
  </div>
</Specimen>

<Specimen id="mirage/chip-removable">
  <div class="flex flex-wrap gap-2">
    {#each chips as chip (chip)}
      <Chip variant="removable" removeLabel={`${chip} entfernen`} onremove={() => (chips = chips.filter((c) => c !== chip))}>{chip}</Chip>
    {:else}
      <button type="button" class="text-sm text-indigo-600 underline dark:text-indigo-400" onclick={() => (chips = ['Auswahl eins', 'Auswahl zwei', 'Auswahl drei'])}>Zurücksetzen</button>
    {/each}
  </div>
</Specimen>

<Specimen id="mirage/avatar">
  <div class="flex flex-wrap items-end gap-4">
    <Avatar name="Alex Berg" size="xs" />
    <Avatar name="Kim Lorenz" size="sm" tone="emerald" />
    <Avatar name="Robin Sommer" size="md" tone="cyan" />
    <Avatar name="Sascha Winter" size="lg" tone="amber" />
    <Avatar name="Jo Hartmann" size="xl" tone="rose" />
  </div>
</Specimen>

<Specimen id="mirage/avatar-group">
  <div class="flex flex-col gap-4">
    <AvatarGroup {people} />
    <AvatarGroup people={people.slice(0, 3)} size="xs" />
  </div>
</Specimen>

<Specimen id="mirage/list-group">
  <div class="max-w-md">
    <ListGroup
      label="Beispielliste"
      items={[
        { label: 'Aktiver Eintrag', description: 'Beschreibung', icon: 'house', href: '#', active: true },
        { label: 'Eintrag als Link', description: 'Beschreibung', icon: 'gear', href: '#', meta: '12' },
        { label: 'Eintrag ohne Link', icon: 'bell', meta: 'neu' },
        { label: 'Gesperrter Eintrag', icon: 'lock', href: '#', disabled: true },
      ]}
    />
  </div>
</Specimen>

<Specimen id="mirage/list-group-flush">
  <Card variant="bordered" padding="none" class="max-w-md overflow-hidden">
    <ListGroup variant="flush" items={[{ label: 'Erster Eintrag', href: '#' }, { label: 'Zweiter Eintrag', href: '#' }, { label: 'Dritter Eintrag', href: '#' }]} />
  </Card>
</Specimen>

<Specimen id="mirage/accordion">
  <div class={page}>
    <Accordion
      bind:open={accordionOpen}
      items={[
        { title: 'Erste Frage?', text: 'Antwort auf die erste Frage in ein bis zwei Sätzen.' },
        { title: 'Zweite Frage?', text: 'Antwort auf die zweite Frage.' },
        { title: 'Dritte Frage, etwas länger formuliert?', text: 'Antwort auf die dritte Frage.' },
      ]}
    />
  </div>
</Specimen>

<Specimen id="mirage/collapse">
  <div class="max-w-md rounded-2xl bg-white p-6 dark:bg-night">
    <Collapse bind:open={collapseOpen} title="Mehr anzeigen">
      <p class="pt-3 text-sm text-gray-600 dark:text-zinc-400">{text} Der Inhalt klappt mit animierter Höhe auf.</p>
    </Collapse>
  </div>
</Specimen>

<Specimen id="mirage/meta-panel">
  <div class="max-w-80">
    <MetaPanel
      title="Angaben"
      items={[
        { label: 'Version', value: '1.4.0' },
        { label: 'Lizenz', value: 'Frei' },
        { label: 'Paket', value: 'paket/erweiterung', wide: true },
        { label: 'Quelle', value: 'Zum Verzeichnis', href: '#', wide: true },
      ]}
    />
  </div>
</Specimen>

<Specimen id="mirage/card-arrow">
  <div class="flex items-center gap-6 text-gray-700 dark:text-slate-300">
    <CardArrow class="size-3" />
    <CardArrow class="size-4" />
    <CardArrow class="size-6" />
    <CardArrow class="size-6" flip />
  </div>
</Specimen>

<Specimen id="mirage/sparkle-star">
  <div class="flex items-center gap-6 text-gray-500 dark:text-gray-400">
    <SparkleStar class="size-3" />
    <SparkleStar class="size-4" />
    <SparkleStar class="size-8 text-violet-400" />
  </div>
</Specimen>
