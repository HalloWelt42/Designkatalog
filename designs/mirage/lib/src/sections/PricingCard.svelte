<script>
  // Preiskarten (Vorgabe F1, F2).
  // mirage/pricing-tier - Abo-Stufe: Fläche gray-100 mit hartem 1 px Ring schwarz (dunkel schwarz 50 % mit
  //   Ring weiß 20 %), Planname als Pille im Titel, Preis 48 px mit Einheit, bei Jahr die Ersparnis in Grün,
  //   großer invertierter Knopf, Häkchenliste mit Kachel limette (dunkel orchidee).
  // mirage/pricing-card - schlichte Stufe: Rundung 24 px, gray-100 (dunkel mirage) mit feinem Ring,
  //   Überzeile grün, Preis 48 px fett, Liste mit grünen Häkchen, Umrissknopf.
  // mirage/pricing-card-featured - hervorgehobene Stufe: Verlauf Smaragd zu Petrol, 2 px Ring, Eckmarke und
  //   optional ein Countdown; nach Ablauf verschwinden Eckmarke und Countdown, die Karte zeigt note.
  // Preise: eine Zeichenkette oder { month, year } passend zum gewählten interval.
  import { scale } from 'svelte/transition';
  import { reveal as revealAction } from '../effects/reveal.js';
  import { prefersReducedMotion } from '../effects/easing.js';
  import PricingCountdown from './PricingCountdown.svelte';
  import { CHECK } from './glyphs.js';

  /**
   * @typedef {{ month: string, year: string }} IntervalText
   * @type {{
   *   variant?: 'tier' | 'plain' | 'featured',
   *   name: string,
   *   price: string | IntervalText,
   *   unit?: string | IntervalText,
   *   interval?: 'month' | 'year',
   *   saving?: string,
   *   note?: string,
   *   badge?: string,
   *   countdown?: { deadline: Date | number | string, label?: string, note?: string } | null,
   *   features?: string[],
   *   action?: { label: string, href?: string, onclick?: () => void },
   *   reveal?: import('../effects/reveal.js').RevealOptions | false,
   *   class?: string
   * }}
   */
  let {
    variant = 'plain',
    name,
    price,
    unit = '',
    interval = 'month',
    saving = '',
    note = '',
    badge = '',
    countdown = null,
    features = [],
    action,
    reveal = false,
    class: className = '',
  } = $props();

  const pick = (text) => (typeof text === 'string' ? text : text?.[interval] ?? '');
  const amount = $derived(pick(price));
  const per = $derived(pick(unit));

  // Frist schon beim Einhängen vorbei: Karte zeigt sofort den abgelaufenen Zustand
  const pastAtStart = () => Boolean(countdown) && new Date(countdown.deadline).getTime() <= Date.now();
  let expired = $state(pastAtStart());
  const running = $derived(Boolean(countdown) && !expired);
  const message = $derived(running ? countdown?.note || note : note);
  const motion = $derived(reveal === false ? { enabled: false } : reveal);
  const pop = (node, options) => scale(node, { start: 0.95, duration: prefersReducedMotion() ? 0 : options.duration });

  const ids = { tier: 'mirage/pricing-tier', plain: 'mirage/pricing-card', featured: 'mirage/pricing-card-featured' };
  const surfaces = {
    tier: 'w-full rounded-2xl bg-gray-100 p-7 ring-1 ring-black dark:bg-black/50 dark:ring-white/20',
    plain: 'rounded-3xl bg-gray-100 p-8 ring-1 ring-gray-200 dark:bg-mirage dark:ring-white/10',
    featured:
      'relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-50 to-teal-50 p-8 ring-2 ring-emerald-300 dark:from-emerald-950/40 dark:to-teal-950/40 dark:ring-emerald-700',
  };
  const buttons = {
    tier: 'my-5 block w-full rounded-2xl bg-zinc-800 py-4 text-center text-sm font-medium text-white transition duration-200 ease-in-out hover:bg-zinc-700 focus-visible:ring-2 focus-visible:ring-indigo-400/70 focus-visible:ring-offset-2 focus-visible:outline-none dark:bg-white dark:text-black dark:hover:bg-zinc-200 dark:focus-visible:ring-offset-black',
    plain: 'mt-8 flex w-full items-center justify-center rounded-xl border border-gray-300 px-6 py-4 text-sm font-semibold text-gray-700 transition hover:border-gray-400 focus-visible:ring-2 focus-visible:ring-emerald-400/70 focus-visible:outline-none dark:border-white/10 dark:text-gray-300 dark:hover:border-white/20',
    featured:
      'mt-8 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-8 py-4 text-center font-semibold text-white transition hover:bg-emerald-700 focus-visible:ring-2 focus-visible:ring-emerald-400/70 focus-visible:ring-offset-2 focus-visible:outline-none dark:focus-visible:ring-offset-night',
  };
</script>

{#snippet checkIcon(cls)}
  <svg class={cls} viewBox={CHECK.viewBox} fill="none" aria-hidden="true">
    <path d={CHECK.d} stroke="currentColor" stroke-width={CHECK.stroke} stroke-linecap="round" stroke-linejoin="round" />
  </svg>
{/snippet}

{#snippet button()}
  {#if action}
    {#if action.href}
      <a href={action.href} class={buttons[variant]}>{action.label}</a>
    {:else}
      <button type="button" onclick={action.onclick} class={buttons[variant]}>{action.label}</button>
    {/if}
  {/if}
{/snippet}

<div data-el={ids[variant]} class={['h-full', surfaces[variant], className]} use:revealAction={motion}>
  {#if variant === 'tier'}
    <h3 class="text-3xl font-semibold">
      <span class="rounded-full bg-zinc-300 px-4 dark:bg-zinc-600">{name}</span>
    </h3>
    <div class="flex items-start gap-1.5 pt-5">
      <div class="text-5xl font-semibold">{amount}</div>
      {#if per}<div class="self-end pb-1.5 text-zinc-500">{per}</div>{/if}
    </div>
    {#if interval === 'year' && saving}
      <div class="pt-1 text-sm text-emerald-600 dark:text-emerald-400" in:pop={{ duration: 150 }} out:pop={{ duration: 75 }}>{saving}</div>
    {/if}
    {@render button()}
    {#if features.length}
      <ul class="space-y-2.5 text-sm">
        {#each features as feature (feature)}
          <li class="flex items-center gap-2">
            <div class="grid size-7 shrink-0 place-items-center rounded-xl bg-[#D4FD7D] dark:bg-[#d68ffe] dark:text-black" aria-hidden="true">
              {@render checkIcon('size-5 shrink-0')}
            </div>
            <div class="font-medium">{feature}</div>
          </li>
        {/each}
      </ul>
    {/if}
  {:else}
    {#if variant === 'featured' && badge && (!countdown || running)}
      <div class="absolute top-6 right-6 rounded-full bg-emerald-600 px-3 py-1 text-xs font-bold text-white">{badge}</div>
    {/if}
    <p class="text-xs font-bold tracking-wider text-emerald-600 uppercase dark:text-emerald-400">{name}</p>
    <div class={['mt-4 flex items-baseline', variant === 'featured' ? 'gap-2' : 'gap-1']}>
      <span class="text-5xl font-bold text-gray-900 dark:text-white">{amount}</span>
      {#if per}<span class="text-sm text-gray-500 dark:text-gray-400">{per}</span>{/if}
    </div>
    {#if message}<p class="mt-2 text-sm text-gray-500 dark:text-gray-400">{message}</p>{/if}
    {#if interval === 'year' && saving}
      <p class="pt-1 text-sm text-emerald-600 dark:text-emerald-400" in:pop={{ duration: 150 }} out:pop={{ duration: 75 }}>{saving}</p>
    {/if}
    {#if countdown && running}
      <PricingCountdown deadline={countdown.deadline} label={countdown.label} inset class="mt-4" bind:expired />
    {/if}
    {#if features.length}
      <ul class="mt-8 space-y-3">
        {#each features as feature (feature)}
          <li class="flex items-center gap-3">
            {@render checkIcon('size-5 shrink-0 text-emerald-600 dark:text-emerald-400')}
            <span class="text-sm text-gray-700 dark:text-gray-300">{feature}</span>
          </li>
        {/each}
      </ul>
    {/if}
    {@render button()}
  {/if}
</div>
