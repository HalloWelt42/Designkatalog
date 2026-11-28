<script>
  // mirage/card-spotlight - großer Werbeblock (C6): Rasterlinien 40 px (Ebene 20 %), drei Leuchtflecken (violett oben links,
  // fuchsia unten rechts, orange mittig), Verlaufsmarke, zweiteiliger Titel mit Verlaufszeile, Lead, Pillenknopf, Eckwinkel.
  // frame: false wie die Vorlage (nur 4 px Abstand mit Ring), true zeichnet den bunten Verlaufsrahmen (Vorgabe 7.7).
  import Icon from '../icons/Icon.svelte';
  import Badge from './Badge.svelte';
  import CardArrow from './CardArrow.svelte';
  import CardCorners from './CardCorners.svelte';
  import { FOCUS_RING_OFFSET } from '../helpers/classes.js';

  /**
   * @type {{
   *   badge?: string,
   *   badgeIcon?: string,
   *   title: string,
   *   highlight?: string,
   *   text?: string,
   *   action?: string,
   *   href?: string,
   *   frame?: boolean,
   *   class?: string
   * }}
   */
  let { badge = '', badgeIcon = 'heart', title, highlight = '', text = '', action = '', href = '#', frame = false, class: className = '' } = $props();

  const gridLight = 'background-image: linear-gradient(rgba(0,0,0,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,.05) 1px, transparent 1px); background-size: 40px 40px;';
  const gridDark = 'background-image: linear-gradient(rgba(255,255,255,.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.03) 1px, transparent 1px); background-size: 40px 40px;';
</script>

<div
  data-el="mirage/card-spotlight"
  class={['relative z-0 h-full overflow-hidden rounded-2xl from-violet-600 via-fuchsia-500 to-orange-400 p-1 ring-1 ring-zinc-200/50 dark:ring-white/20', frame ? 'bg-gradient-to-br' : '', className]}
>
  <div class="relative z-0 flex h-full flex-col items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-[#F9F9F9] via-white to-[#F9F9F9] px-6 py-12 text-center md:px-12 md:py-16 lg:py-20 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
    <div class="pointer-events-none absolute inset-0 -z-10 opacity-20" aria-hidden="true">
      <div class="absolute inset-0 dark:hidden" style={gridLight}></div>
      <div class="absolute inset-0 hidden dark:block" style={gridDark}></div>
    </div>
    <div class="pointer-events-none absolute -top-20 -left-20 -z-10 size-60 rounded-full bg-violet-500/30 blur-[80px]"></div>
    <div class="pointer-events-none absolute -right-20 -bottom-20 -z-10 size-60 rounded-full bg-fuchsia-500/30 blur-[80px]"></div>
    <div class="pointer-events-none absolute top-1/2 left-1/2 -z-10 size-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-500/20 blur-[60px]"></div>

    {#if badge}
      <Badge variant="gradient" class="mb-4"><Icon name={badgeIcon} class="text-[0.875rem]" />{badge}</Badge>
    {/if}
    <h2 class="max-w-full text-2xl font-semibold tracking-tight text-gray-800 xs:text-3xl sm:text-4xl dark:text-white">
      <span class="block">{title}</span>
      {#if highlight}
        <span class="block bg-gradient-to-r from-violet-400 via-fuchsia-400 to-orange-400 bg-clip-text pb-1 text-transparent">{highlight}</span>
      {/if}
    </h2>
    {#if text}<p class="mx-auto mt-4 max-w-[min(42rem,100%)] text-lg text-gray-600 sm:text-xl md:mt-6 md:text-2xl dark:text-slate-300">{text}</p>{/if}
    {#if action}
      <div class="mt-8 md:mt-10">
        <a
          {href}
          class={['group inline-flex items-center gap-2 rounded-full bg-gray-900 px-4 py-2 text-sm font-medium text-white transition duration-300 hover:bg-gray-800 dark:bg-white dark:text-slate-900 dark:hover:bg-gray-100', FOCUS_RING_OFFSET]}
        >
          {action}
          <CardArrow class="size-4 transition duration-300 motion-safe:group-hover:translate-x-1" />
        </a>
      </div>
    {/if}
    <CardCorners />
  </div>
</div>
