<script>
  import { Bild } from '@designkatalog/demo-kit';
  import { bildFuer } from '@designkatalog/demo-content';
  import {
    Heading,
    HeadingAccent,
    DisplayHeading,
    Eyebrow,
    Lead,
    Text,
    Blockquote,
    List,
    DescriptionList,
    Prose,
    HeadingAnchor,
    ProseGallery,
    Code,
    CodeBlock,
    CodeSnippet,
    Kbd,
    Table,
    Figure,
    RuleDiamond,
    BlogHeader,
    ArticleHeader,
    ExtensionHeader,
  } from '@designkatalog/mirage';
  import Specimen from '../Specimen.svelte';

  const headings = [
    ['mirage/heading-hero', 'hero', 'Ein Titel für die Startseite'],
    ['mirage/heading-page-compact', 'page-compact', 'Titel kompakt'],
    ['mirage/heading-page-bold', 'page-bold', 'Titel durchgehend fett'],
    ['mirage/heading-blog', 'blog', 'Titel der Blogliste'],
    ['mirage/heading-article', 'article', 'Titel einer Langtextseite'],
    ['mirage/heading-docs', 'docs', 'Titel einer Doku-Seite'],
    ['mirage/heading-error', 'error', 'Seite nicht gefunden'],
    ['mirage/heading-detail', 'detail', 'Titel einer Detailseite'],
    ['mirage/heading-section', 'section', 'Abschnittstitel'],
    ['mirage/heading-section-sub', 'section-sub', 'Abschnittstitel Unterseite'],
    ['mirage/heading-promo', 'promo', 'Titel im Werbeblock'],
    ['mirage/heading-card-lg', 'card-lg', 'Kartentitel groß'],
    ['mirage/heading-card', 'card', 'Kartentitel'],
    ['mirage/heading-card-sm', 'card-sm', 'Kartentitel klein'],
  ];

  const eyebrows = [
    ['mirage/eyebrow', 'section', 'Überzeile über dem Titel'],
    ['mirage/eyebrow-caps', 'caps', 'Überzeile'],
    ['mirage/eyebrow-muted', 'muted', 'Unterstützt von'],
    ['mirage/eyebrow-aside', 'aside', 'Angaben'],
    ['mirage/eyebrow-amber', 'amber', 'Nur noch kurz'],
    ['mirage/eyebrow-emerald', 'emerald', 'Ersparnis'],
  ];

  const sampleJs = `import { Karte } from './karte.js';

// Eine Karte mit Titel anlegen
const abstand = 16;
export function zeigen(ziel) {
  return new Karte({ titel: "Titel", abstand, sichtbar: true });
}`;
  const sampleBash = `npm install paket --save-dev
cd $HOME/projekt # in den Ordner wechseln
npm run bauen`;
  const sampleCss = `.karte {
  --abstand: 1rem;
  border-radius: 16px;
  padding: var(--abstand);
}`;
  const sampleHtml = `<section class="karte">
  <h2>Titel</h2>
  <!-- kurzer Hinweis -->
  <p>Beschreibung</p>
</section>`;

  const columns = [
    { key: 'name', label: 'Name' },
    { key: 'ort', label: 'Ort' },
    { key: 'stand', label: 'Stand' },
    { key: 'menge', label: 'Menge', align: 'end' },
  ];
  const rows = [
    { name: 'Eintrag eins', ort: 'Lager Nord', stand: 'bereit', menge: 12 },
    { name: 'Eintrag zwei', ort: 'Lager Süd', stand: 'in Arbeit', menge: 4 },
    { name: 'Eintrag drei', ort: 'Lager West', stand: 'geplant', menge: 128 },
  ];
  const details = [
    { term: 'Fassung', detail: '2.4.1' },
    { term: 'Stand', detail: '12.03.2026' },
    { term: 'Lizenz', detail: 'Frei nutzbar' },
    { term: 'Größe', detail: '48 KB' },
    { term: 'Quelle', detail: 'Zum Verzeichnis', href: '#', wide: true },
  ];
  const tag = 'inline-flex items-center gap-1 rounded-full border border-gray-200 px-2 py-0.5 text-xs font-medium text-gray-700 dark:border-gray-600 dark:text-gray-300';
</script>

<Specimen id="mirage/heading-page">
  <div class="space-y-6">
    <Heading role="page">Ein <HeadingAccent>Akzent</HeadingAccent> im <HeadingAccent strong>Seitentitel</HeadingAccent></Heading>
    <Heading role="page" level={2}>Gleiche Rolle als h2</Heading>
  </div>
</Specimen>

{#each headings as [id, role, text] (id)}
  <Specimen {id}>
    <Heading {role}>{text}</Heading>
  </Specimen>
{/each}

<Specimen id="mirage/heading-accent">
  <Heading role="page">Gut <HeadingAccent>gestaltet</HeadingAccent></Heading>
</Specimen>

<Specimen id="mirage/heading-strong">
  <Heading role="page">Mit einem <HeadingAccent strong>fetten</HeadingAccent> Wort</Heading>
</Specimen>

<Specimen id="mirage/display-heading">
  <div class="grid grid-cols-1 gap-10 md:grid-cols-2">
    <DisplayHeading parts={['Gestaltet', 'mit Freude']} />
    <DisplayHeading parts={['Gesammelt', 'aus Momenten']} tone="purple" />
  </div>
</Specimen>

<Specimen id="mirage/display-heading-steps">
  <div class="grid grid-cols-1 gap-10 md:grid-cols-2">
    <DisplayHeading parts={['Gestaltet', 'mit Freude']} steps />
    <DisplayHeading parts={['Gesammelt', 'aus Momenten']} tone="purple" steps />
  </div>
</Specimen>

<Specimen id="mirage/display-heading-compare">
  <DisplayHeading variant="compare" parts={['Erster Weg,', 'zweiter Weg,', 'ein klarer Weg']} />
</Specimen>

<Specimen id="mirage/display-heading-course">
  <DisplayHeading variant="course" parts={['Lernen in', 'sechs Wochen']} />
</Specimen>

{#each eyebrows as [id, variant, text] (id)}
  <Specimen {id}>
    <div class="flex flex-col gap-1">
      <Eyebrow {variant}>{text}</Eyebrow>
      {#if variant === 'section'}<Heading role="section">Abschnittstitel</Heading>{/if}
    </div>
  </Specimen>
{/each}

<Specimen id="mirage/lead-home">
  <Lead variant="home">
    Ein kurzer Einleitungstext mit <Text variant="mark">hervorgehobenen Wörtern</Text>, der mittig unter dem Titel steht und mit
    der Breite wächst.
  </Lead>
</Specimen>

<Specimen id="mirage/lead">
  <Lead>Ein kurzer Einleitungstext unter dem Seitentitel, der in einem Satz sagt, worum es geht.</Lead>
</Specimen>

<Specimen id="mirage/lead-blog">
  <Lead variant="blog">Ein kurzer Einleitungstext im Blogkopf mit großzügiger Zeilenhöhe.</Lead>
</Specimen>

<Specimen id="mirage/text">
  <Text>Ein Absatz Fließtext mit <Text variant="strong">betonter Stelle</Text> und einem <Text variant="link" href="#">Textlink</Text>.</Text>
</Specimen>

<Specimen id="mirage/text-small">
  <Text variant="small">Kurzer Kartentext in 14 px mit großzügiger Zeilenhöhe.</Text>
</Specimen>

<Specimen id="mirage/text-meta">
  <Text variant="meta">12.03.2026 · 4 Minuten</Text>
</Specimen>

<Specimen id="mirage/text-strong">
  <Text>Ein Satz mit <Text variant="strong">betontem Teil</Text> im Fließtext.</Text>
</Specimen>

<Specimen id="mirage/text-muted">
  <Text variant="muted">Nebenangabe in zurückhaltendem Grau</Text>
</Specimen>

<Specimen id="mirage/text-mark">
  <Text>Ein Satz mit einem <Text variant="mark">hervorgehobenen Wort</Text>.</Text>
</Specimen>

<Specimen id="mirage/text-link">
  <Text>Mehr dazu im <Text variant="link" href="#">Abschnitt Grundlagen</Text>.</Text>
</Specimen>

<Specimen id="mirage/text-link-card">
  <Text variant="link-card" href="#">Alle Angaben ansehen</Text>
</Specimen>

<Specimen id="mirage/blockquote">
  <div class="space-y-6">
    <Blockquote>Ein kurzes Zitat, das einen Gedanken auf den Punkt bringt.</Blockquote>
    <Blockquote cite="Name, Ort">Ein Zitat mit Quelle darunter.</Blockquote>
  </div>
</Specimen>

<Specimen id="mirage/list-bullet">
  <List items={['Erster Punkt', 'Zweiter Punkt', 'Dritter Punkt']} />
</Specimen>

<Specimen id="mirage/list-ordered">
  <List variant="ordered" items={['Paket hinzufügen', 'Einstellung anlegen', 'Ansicht öffnen']} />
</Specimen>

<Specimen id="mirage/list-check">
  <List variant="check" items={['Unbegrenzte Projekte', 'Hilfe per Nachricht', 'Neue Fassungen inklusive']} />
</Specimen>

<Specimen id="mirage/list-compact">
  <List variant="compact" items={['Schnell eingerichtet', 'Für Telefon und Rechner', 'Offen erweiterbar']} />
</Specimen>

<Specimen id="mirage/description-list">
  <div class="max-w-sm rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-slate-800/50">
    <DescriptionList items={details} />
  </div>
</Specimen>

<Specimen id="mirage/description-list-rows">
  <DescriptionList variant="rows" items={details} />
</Specimen>

{#snippet proseBody()}
  <h2 id="einrichten">Einrichten<HeadingAnchor href="#einrichten" /></h2>
  <p>
    Ein Absatz mit <strong>betontem Text</strong>, einem <a href="#einrichten">Link im Text</a> und Code wie <code>paket.zeigen()</code>.
    Fahre über die Überschrift, um die Raute zu sehen.
  </p>
  <h3 id="schritte">Schritte<HeadingAnchor href="#schritte" /></h3>
  <ol>
    <li>Paket hinzufügen</li>
    <li>Einstellung anlegen</li>
  </ol>
  <blockquote><p>Ein kurzer Hinweis als Zitat.</p></blockquote>
  <CodeBlock code={sampleBash} lang="bash" />
  <Figure label="Beispielansicht" caption="Bildunterschrift zur Abbildung" tone="sky">
    {#snippet cover()}<Bild bild={bildFuer('b3')} />{/snippet}
  </Figure>
  <h4>Übersicht</h4>
  <table>
    <thead><tr><th>Name</th><th>Ort</th><th>Stand</th></tr></thead>
    <tbody>
      <tr><td>Eintrag eins</td><td>Lager Nord</td><td>bereit</td></tr>
      <tr><td>Eintrag zwei</td><td>Lager Süd</td><td>geplant</td></tr>
    </tbody>
  </table>
{/snippet}

<Specimen id="mirage/prose">
  <Prose>{@render proseBody()}</Prose>
</Specimen>

<Specimen id="mirage/prose-docs">
  <Prose variant="docs">{@render proseBody()}</Prose>
</Specimen>

<Specimen id="mirage/heading-anchor">
  <Prose>
    <h2 id="abschnitt-raute">Überschrift mit Raute<HeadingAnchor href="#abschnitt-raute" /></h2>
  </Prose>
</Specimen>

<Specimen id="mirage/prose-gallery">
  <Prose>
    <p>Galerie im Langtext:</p>
    <ProseGallery items={[{ label: 'Bild eins', tone: 'violet' }, { label: 'Bild zwei', tone: 'cyan' }, { label: 'Bild drei', tone: 'amber' }]}>
      {#snippet cover(_, i)}<Bild bild={bildFuer(['b5', 'm2', 'g8'][i])} />{/snippet}
    </ProseGallery>
  </Prose>
</Specimen>

<Specimen id="mirage/code-inline">
  <Text>Rufe <Code>zeigen()</Code> auf, sobald die Seite geladen ist.</Text>
</Specimen>

<Specimen id="mirage/code-inline-plain">
  <Text>In der Merkmalskarte: <Code variant="plain">einstellung.json</Code></Text>
</Specimen>

<Specimen id="mirage/code-inline-soft">
  <Text>In der Schrittliste: <Code variant="soft">npm run bauen</Code></Text>
</Specimen>

<Specimen id="mirage/code-package">
  <Code variant="package">anbieter/paket-name</Code>
</Specimen>

<Specimen id="mirage/code-block">
  <div class="space-y-6">
    <CodeBlock code={sampleJs} lang="js" />
    <CodeBlock code={sampleJs} lang="js" lineNumbers focus={[4, 5]} />
    <CodeBlock code={sampleCss} lang="css" />
    <CodeBlock code={sampleHtml} lang="html" />
  </div>
</Specimen>

<Specimen id="mirage/code-snippet">
  <CodeSnippet
    tabs={[
      { label: 'Befehle', code: sampleBash, lang: 'bash' },
      { label: 'Skript', code: sampleJs, lang: 'js' },
      { label: 'Stile', code: sampleCss, lang: 'css' },
    ]}
  />
</Specimen>

<Specimen id="mirage/kbd">
  <div class="flex flex-wrap items-center gap-4 text-sm text-gray-600 dark:text-zinc-400">
    <span class="inline-flex items-center gap-1"><Kbd>Strg</Kbd> + <Kbd>K</Kbd> Suche</span>
    <span class="inline-flex items-center gap-1"><Kbd>Esc</Kbd> schließen</span>
    <span class="inline-flex items-center gap-1"><Kbd>↑</Kbd><Kbd>↓</Kbd> wählen</span>
  </div>
</Specimen>

<Specimen id="mirage/table">
  <Table {columns} {rows} caption="Übersicht" />
</Specimen>

<Specimen id="mirage/table-card">
  <Table {columns} {rows} card />
</Specimen>

<Specimen id="mirage/figure">
  <div class="grid grid-cols-1 gap-6 md:grid-cols-2">
    <Figure label="Beispielansicht" caption="Bildunterschrift" tone="violet">
      {#snippet cover()}<Bild bild={bildFuer('b1')} />{/snippet}
    </Figure>
    <Figure label="Quadratische Ansicht" ratio="square" tone="emerald">
      {#snippet cover()}<Bild bild={bildFuer('g1')} />{/snippet}
    </Figure>
    <Figure label="Ohne Bild" caption="Ohne Bild: Platzhalter im Ton" tone="emerald" />
  </div>
</Specimen>

<Specimen id="mirage/figure-plain">
  <Figure label="Schlichte Abbildung" caption="Ohne Rundung und Schatten" plain tone="gray">
    {#snippet cover()}<Bild bild={bildFuer('n2')} />{/snippet}
  </Figure>
</Specimen>

<Specimen id="mirage/rule-diamond">
  <RuleDiamond />
</Specimen>

<Specimen id="mirage/header-back-link">
  <ArticleHeader title="Ein Artikel mit Zurück-Link" date="12.03.2026" datetime="2026-03-12" backLabel="Zurück zur Übersicht" image={false} />
</Specimen>

<Specimen id="mirage/blog-header">
  <BlogHeader title="Neuigkeiten" lead="Ein kurzer Einleitungstext über Neuigkeiten, Anleitungen und Einblicke." />
</Specimen>

<Specimen id="mirage/article-header">
  <ArticleHeader title="Ein Artikel über ein spannendes Thema" date="12.03.2026" datetime="2026-03-12" backLabel="Alle Artikel">
    {#snippet cover()}<Bild bild={bildFuer('b4')} />{/snippet}
  </ArticleHeader>
</Specimen>

<Specimen id="mirage/extension-header">
  <ExtensionHeader title="Erweiterung" pkg="anbieter/paket-name" text="Ein kurzer Satz, was diese Erweiterung kann." icon="bell" tone="indigo">
    {#snippet tags()}
      <span class={tag}>Telefon</span>
      <span class={tag}>Rechner</span>
      <span class="inline-flex items-center rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-medium text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400">Geprüft</span>
    {/snippet}
  </ExtensionHeader>
</Specimen>
