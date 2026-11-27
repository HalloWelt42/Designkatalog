<script>
  // mirage/extension-header - Kopf einer Erweiterungsseite (Vorgabe I3): Leuchtfleck, Zurück-Link,
  // Kachel 64 px mit Farbverlauf und Symbol, H1 24 / 30 px fett, Paketname in Monospace, Kurztext, Marken-Zeile.
  import Icon from '../icons/Icon.svelte';
  import BackLink from './BackLink.svelte';

  /**
   * @type {{
   *   title: string,
   *   pkg?: string,
   *   text?: string,
   *   icon?: string,
   *   tone?: 'violet' | 'orange' | 'amber' | 'green' | 'blue' | 'indigo' | 'pink' | 'slate',
   *   backHref?: string,
   *   backLabel?: string,
   *   tags?: import('svelte').Snippet,
   *   class?: string
   * }}
   */
  let {
    title,
    pkg = '',
    text = '',
    icon = 'puzzle-piece',
    tone = 'violet',
    backHref = '#',
    backLabel = 'Zurück',
    tags,
    class: className = '',
  } = $props();

  // Erkennungsfarbe der Kachel (wie Erweiterungskarten)
  const tones = {
    violet: 'from-violet-500 to-fuchsia-600',
    orange: 'from-orange-500 to-red-600',
    amber: 'from-amber-500 to-yellow-500',
    green: 'from-green-500 to-emerald-600',
    blue: 'from-blue-500 to-cyan-500',
    indigo: 'from-indigo-500 to-purple-600',
    pink: 'from-pink-500 to-rose-600',
    slate: 'from-slate-600 to-gray-700',
  };
</script>

<header data-el="mirage/extension-header" class={['relative isolate', className]}>
  <div class="pointer-events-none absolute -top-10 left-10 -z-10 size-60 rounded-full bg-violet-100/70 blur-3xl dark:bg-slate-500/30"></div>
  <BackLink href={backHref} label={backLabel} />
  <div class="mt-8 flex items-center gap-4">
    <div class={['grid size-16 shrink-0 place-items-center rounded-2xl bg-gradient-to-br text-white', tones[tone]]}>
      <Icon name={icon} class="text-3xl" />
    </div>
    <div class="min-w-0">
      <h1 class="text-2xl font-bold text-pretty sm:text-3xl">{title}</h1>
      {#if pkg}<p class="mt-1 truncate font-mono text-sm text-gray-500 dark:text-gray-400">{pkg}</p>{/if}
    </div>
  </div>
  {#if text}<p class="mt-4 text-pretty text-gray-600 dark:text-gray-400">{text}</p>{/if}
  {#if tags}<div class="mt-3 flex flex-wrap items-center gap-3">{@render tags()}</div>{/if}
</header>
