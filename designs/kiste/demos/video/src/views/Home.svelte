<script>
  // Mediathek: Empfehlung, Kennzahlen, Wahl der Art (in der Adresse) und die Reihen Weiterschauen (mit Fortschritt),
  // Neu und Wissen als gleich hohe Karten; mit gewählter Art alle Titel dieser Art.
  import { Grid, Section, Stat, Segmented, Heading, Lead, Link } from '@designkatalog/kiste';
  import { route, href, navigate } from '../lib/router.svelte.js';
  import { list, watching } from '../lib/player.svelte.js';
  import { titles, rows, kinds, titleById, featuredTitle, libraryTitle } from '../library.js';
  import Hero from '../parts/Hero.svelte';
  import VideoCard from '../parts/VideoCard.svelte';

  /** @type {{ phone?: boolean }} */
  let { phone = false } = $props();

  const kind = $derived(kinds.includes(route.query.art) ? route.query.art : '');
  const options = $derived([{ value: '', label: 'Alle', count: titles.length }, ...kinds.map((k) => ({ value: k, label: k, count: titles.filter((t) => t.kind === k).length }))]);
  const hours = $derived(Math.round(titles.reduce((sum, t) => sum + t.minutes, 0) / 60));
  const sections = $derived(
    kind
      ? [{ title: kind, items: titles.filter((t) => t.kind === kind), progress: false }]
      : [
          { title: 'Weiterschauen', items: watching(), progress: true, more: href({ seite: 'weiterschauen' }) },
          ...rows.filter((r) => r.title !== 'Weiterschauen').map((r) => ({ title: r.title, items: r.ids.map(titleById), progress: false })),
        ],
  );
</script>

{#if phone}
  <div class="grid gap-1"><Heading level={1}>{libraryTitle}</Heading><Lead><b>{titles.length}</b> Titel, gut <b>{hours}</b> Stunden</Lead></div>
{/if}

{#if !kind}<Hero title={featuredTitle} {phone} />{/if}

<Grid cols={{ base: 2, '@2xl': 4 }}>
  <Stat value={titles.length} label="Titel" icon="film" />
  <Stat value={watching().length} label="angefangen" icon="clock-rotate-left" href={href({ seite: 'weiterschauen' })} />
  <Stat value={list.ids.length} label="Merkliste" icon="bookmark" href={href({ seite: 'merkliste' })} />
  <Stat value={hours} label="Stunden" icon="hourglass-half" />
</Grid>

<Segmented look="pills" {options} value={kind} label="Art" onchange={(v) => navigate(href({ art: v }), { replace: true, keepScroll: true })} />

{#each sections as section (section.title)}
  {#if section.items.length}
    <Section title={section.title} count="{section.items.length} Titel">
      {#snippet actions()}{#if section.more}<Link href={section.more} iconRight="chevron-right">Alle</Link>{/if}{/snippet}
      <Grid pattern="karten">
        {#each section.items as title (title.id)}<VideoCard {title} showProgress={section.progress} />{/each}
      </Grid>
    </Section>
  {/if}
{/each}
