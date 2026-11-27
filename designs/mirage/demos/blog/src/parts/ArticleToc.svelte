<script>
  // Inhaltsverzeichnis der Seitenleiste (Rechner): Linie links wie die Doku-Navigation, der Abschnitt im Blick
  // ist violett markiert. Darunter die verbleibende Lesezeit nach dem Lesefortschritt.
  // Klick springt weich (bei reduzierter Bewegung sofort) und lässt die Adresse unverändert.
  import { Eyebrow, Icon } from '@designkatalog/mirage';

  /** @type {{ items: Array<{ id: string, title: string }>, minutes: number, source?: HTMLElement }} */
  let { items, minutes, source } = $props();

  let current = $state('');
  let progress = $state(0);

  const reduce = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const left = $derived(Math.max(0, Math.ceil(minutes * (1 - progress))));

  // Abschnitt im Blick: die letzte Überschrift, die das obere Viertel erreicht hat
  $effect(() => {
    if (!source) return;
    const headings = items.map((item) => document.getElementById(item.id)).filter(Boolean);
    const update = () => {
      const line = window.innerHeight * 0.25;
      let found = headings[0]?.id ?? '';
      for (const heading of headings) if (heading.getBoundingClientRect().top <= line) found = heading.id;
      current = found;
      const box = source.getBoundingClientRect();
      const total = box.height - window.innerHeight * 0.5;
      progress = total > 0 ? Math.min(1, Math.max(0, (window.innerHeight * 0.5 - box.top) / total)) : 1;
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  });

  function jump(event, id) {
    event.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: reduce() ? 'auto' : 'smooth', block: 'start' });
  }
</script>

<nav data-el="mirage/blog-toc" aria-label="Inhalt dieses Beitrags">
  <Eyebrow variant="aside" as="h2">Inhalt</Eyebrow>
  {#if items.length}
    <ul class="mt-4 border-l-2 border-gray-200 dark:border-white/10">
      {#each items as item (item.id)}
        <li>
          <a
            href="#{item.id}"
            aria-current={current === item.id ? 'location' : undefined}
            onclick={(event) => jump(event, item.id)}
            class={[
              '-ml-0.5 block border-l-2 py-1.5 pl-4 text-sm transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/70',
              current === item.id
                ? 'border-violet-400 font-medium text-gray-900 dark:border-violet-400/90 dark:text-white'
                : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-800 dark:text-gray-400 dark:hover:border-white/20 dark:hover:text-gray-100',
            ]}
          >
            {item.title}
          </a>
        </li>
      {/each}
    </ul>
  {:else}
    <p class="mt-3 text-sm text-gray-500 dark:text-gray-400">Ein Abschnitt ohne Zwischentitel.</p>
  {/if}
  <p class="mt-6 inline-flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400" aria-live="off">
    <Icon name="hourglass-half" class="opacity-60" />
    {left === 0 ? 'Zu Ende gelesen' : `Noch etwa ${left} ${left === 1 ? 'Minute' : 'Minuten'}`}
  </p>
</nav>
