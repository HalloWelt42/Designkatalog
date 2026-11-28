<script>
  // Angaben neben dem Artikel: Lesefortschritt als Balken mit verbleibender Zeit in Mono, Inhaltsverzeichnis mit
  // dem aktuellen Abschnitt und die Eckdaten (Datum, Lesezeit, Wörter, Kommentare). Der Fortschritt folgt dem
  // Rollen der Seite; die Messung läuft nur, solange die Ansicht offen ist.
  import { Card, Meter, Toc, DescriptionList } from '@designkatalog/strukturblick';
  import { formatDate } from '@designkatalog/demo-content';
  import { commentsOf } from '../lib/state.svelte.js';
  import { anchorOf, wordsOf } from '../posts.js';

  /** @type {{ post: import('../posts.js').Post, toc?: boolean }} */
  let { post, toc = true } = $props();

  const sections = $derived(post.body.filter((b) => b.type === 'h2').map((b) => ({ id: anchorOf(b.text ?? ''), label: b.text ?? '' })));
  let progress = $state(0);
  let current = $state('');

  $effect(() => {
    const body = document.querySelector('[data-el="strukturblick/blog-article-body"]');
    if (!body) return;
    let frame = 0;
    const measure = () => {
      frame = 0;
      const box = body.getBoundingClientRect();
      const span = Math.max(1, box.height - window.innerHeight * 0.5);
      progress = Math.round(Math.min(1, Math.max(0, (window.innerHeight * 0.3 - box.top) / span)) * 100);
      let active = sections[0]?.id ?? '';
      for (const s of sections) {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.35) active = s.id;
      }
      current = active;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  });

  const left = $derived(Math.max(0, Math.ceil(post.minutes * (1 - progress / 100))));
  const facts = $derived([
    { term: 'Erschienen', value: formatDate(post.date), mono: true },
    { term: 'Lesezeit', value: `${post.minutes} min`, mono: true },
    { term: 'Wörter', value: wordsOf(post), mono: true },
    { term: 'Kommentare', value: commentsOf(post.id).length, mono: true },
  ]);
</script>

<div data-el="strukturblick/blog-article-info" class="flex min-w-0 flex-col gap-3">
  <Card title="Gelesen" icon="glasses">
    {#snippet aside()}<span class="font-sb-mono text-sb-klein whitespace-nowrap text-sb-text-2">{progress} %</span>{/snippet}
    <Meter value={progress} size="md" label="Gelesen: {progress} Prozent" />
    <p class="m-0 mt-2 text-sb-klein text-sb-text-3">
      {#if progress >= 100}Zu Ende gelesen{:else}Noch etwa <span class="font-sb-mono whitespace-nowrap">{left} min</span>{/if}
    </p>
  </Card>
  {#if toc && sections.length}
    <Card>
      <Toc items={sections} value={current || sections[0].id} title="In diesem Beitrag" />
    </Card>
  {/if}
  <Card title="Angaben" icon="circle-info">
    <DescriptionList items={facts} />
  </Card>
</div>
