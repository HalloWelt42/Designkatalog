<script>
  import { DuoIcon, Icon, DUO_ICONS, DUO_ICON_NAMES } from '@designkatalog/mirage';
  import {
    TYPE_SCALE, WEIGHTS, SPACING, RADII, SHADOWS, BREAKPOINTS, LAYERS, MOTION,
    OWN_COLORS, COLOR_ROLES, TEXT_ROLES, RINGS,
  } from '@designkatalog/mirage/tokens';
  import Specimen from '../Specimen.svelte';

  const cell = 'rounded-xl bg-white p-4 ring-1 ring-zinc-200/80 dark:bg-haiti dark:ring-white/10';
  const code = 'font-mono text-xs text-gray-500 dark:text-zinc-500';
</script>

<Specimen id="mirage/color-palette">
  <div data-el="mirage/color-palette" class="grid grid-cols-2 gap-3 xs:grid-cols-3 sm:grid-cols-4 lg:grid-cols-6">
    {#each OWN_COLORS as color (color.token)}
      <div class="overflow-hidden rounded-xl bg-white ring-1 ring-zinc-200/80 dark:bg-haiti dark:ring-white/10">
        <div class="h-16 {color.bg}"></div>
        <div class="p-3">
          <p class="text-sm font-medium text-gray-900 dark:text-white">{color.token}</p>
          <code class={code}>{color.hex}</code>
          <p class="mt-1 text-xs text-gray-600 dark:text-zinc-400">{color.use}</p>
        </div>
      </div>
    {/each}
  </div>
  <p class="mt-4 text-sm text-gray-600 dark:text-zinc-400">Dazu die Standardpalette (gray, zinc, slate, violet, indigo, cyan, emerald, orange, amber, red und weitere).</p>
</Specimen>

<Specimen id="mirage/color-modes">
  <div data-el="mirage/color-modes" class="grid grid-cols-1 gap-4 md:grid-cols-2">
    {#each [['Hell', 'light'], ['Dunkel', 'dark']] as [label, mode] (mode)}
      <div class={['rounded-2xl p-5', mode === 'light' ? 'bg-white ring-1 ring-zinc-200/80' : 'bg-night ring-1 ring-white/10']}>
        <p class={['mb-3 text-xs font-semibold tracking-wider uppercase', mode === 'light' ? 'text-gray-500' : 'text-gray-400']}>{label}</p>
        <div class="space-y-2">
          {#each COLOR_ROLES as item (item.role)}
            <div class={['flex flex-wrap items-center justify-between rounded-lg px-3 py-2 text-sm', item[mode], mode === 'light' ? 'ring-1 ring-black/5' : 'ring-1 ring-white/10', item.ink ?? (mode === 'light' ? 'text-gray-800' : 'text-white')]}>
              <span>{item.role}</span><code class="text-xs opacity-60">{item[mode]}</code>
            </div>
          {/each}
          <div class="pt-2">
            {#each TEXT_ROLES as item (item.role)}
              <p class={['flex flex-wrap justify-between text-sm', item[mode]]}><span>{item.role}</span><code class="text-xs opacity-60">{item[mode]}</code></p>
            {/each}
          </div>
        </div>
      </div>
    {/each}
  </div>
</Specimen>

<Specimen id="mirage/ring-styles">
  <div data-el="mirage/ring-styles" class="grid grid-cols-1 gap-4 md:grid-cols-2">
    {#each [['Hell', 'light'], ['Dunkel', 'dark']] as [label, mode] (mode)}
      <div class={['grid grid-cols-1 gap-3 rounded-2xl p-5 sm:grid-cols-2', mode === 'light' ? 'bg-white' : 'bg-night']}>
        <p class={['text-xs font-semibold tracking-wider uppercase sm:col-span-2', mode === 'light' ? 'text-gray-500' : 'text-gray-400']}>{label}</p>
        {#each RINGS as ring (ring.role)}
          <div class={['rounded-2xl p-4 text-sm', ring[mode], mode === 'light' ? 'bg-gray-100 text-gray-800' : 'bg-mirage text-white']}>
            {ring.role}<br /><code class="text-xs opacity-60">{ring[mode]}</code>
          </div>
        {/each}
      </div>
    {/each}
  </div>
</Specimen>

<Specimen id="mirage/type-scale">
  <div data-el="mirage/type-scale" class="space-y-3">
    {#each TYPE_SCALE as step (step.token)}
      <div class="flex flex-wrap items-baseline gap-x-5 gap-y-1 border-b border-zinc-200/80 pb-3 last:border-0 dark:border-white/10">
        <code class="{code} w-24 shrink-0">{step.token}</code>
        <code class="{code} w-28 shrink-0">{step.px} px / {step.line}</code>
        <span class="{step.token} min-w-0 truncate font-semibold text-gray-900 dark:text-white">Überschrift</span>
      </div>
    {/each}
    <div class="flex flex-wrap gap-6 pt-2">
      {#each WEIGHTS as weight (weight.token)}
        <div class="text-lg text-gray-900 dark:text-white {weight.token}">
          Poppins {weight.value} <code class={code}>{weight.token}</code>
        </div>
      {/each}
    </div>
  </div>
</Specimen>

<Specimen id="mirage/spacing-scale">
  <div data-el="mirage/spacing-scale" class="space-y-1.5">
    {#each SPACING as space (space.step)}
      <div class="flex items-center gap-4">
        <code class="{code} w-10 shrink-0 text-right">{space.step}</code>
        <code class="{code} w-28 shrink-0">{space.rem} · {space.px} px</code>
        <div class="h-3 rounded-sm bg-violet-400/40 ring-1 ring-violet-400/70" style:width={space.rem}></div>
      </div>
    {/each}
    <p class="pt-3 text-sm text-gray-600 dark:text-zinc-400">
      Eine Stufe sind 0.25rem. Alle Abstände (p-, m-, gap-, space-, inset-) nutzen dieselbe Reihe.
    </p>
  </div>
</Specimen>

<Specimen id="mirage/radius-scale">
  <div data-el="mirage/radius-scale" class="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7">
    {#each RADII as radius (radius.token)}
      <div class="flex flex-col gap-2">
        <div class="h-20 bg-gradient-to-br from-violet-400/40 to-cyan-400/30 ring-1 ring-violet-400/50 {radius.token}"></div>
        <code class={code}>{radius.token}</code>
        <span class="text-xs text-gray-600 dark:text-zinc-400">{radius.value} · {radius.use}</span>
      </div>
    {/each}
  </div>
</Specimen>

<Specimen id="mirage/shadow-scale">
  <div data-el="mirage/shadow-scale" class="grid grid-cols-2 gap-6 sm:grid-cols-5">
    {#each SHADOWS as shadow (shadow.token)}
      <div class="flex flex-col gap-3">
        <div class="h-20 rounded-2xl bg-white dark:bg-zinc-700 {shadow.token} dark:shadow-black/60"></div>
        <code class={code}>{shadow.token}</code>
        <span class="text-xs text-gray-600 dark:text-zinc-400">{shadow.use}</span>
      </div>
    {/each}
  </div>
</Specimen>

<Specimen id="mirage/breakpoints">
  <div data-el="mirage/breakpoints" class="space-y-2">
    {#each BREAKPOINTS as bp (bp.token)}
      <div class="flex items-center gap-4">
        <code class="{code} w-10 shrink-0">{bp.token}</code>
        <code class="{code} w-36 shrink-0 whitespace-nowrap">ab {bp.min} · {bp.px} px</code>
        <div class="h-2 min-w-0 rounded-full bg-cyan-400/40" style:width="{(bp.px / 1536) * 100}%"></div>
      </div>
    {/each}
  </div>
</Specimen>

<Specimen id="mirage/layers">
  <ul data-el="mirage/layers" class="space-y-2 text-sm text-gray-700 dark:text-slate-300">
    {#each LAYERS as layer (layer.token)}
      <li class="flex gap-4"><code class="{code} w-12 shrink-0">{layer.token}</code>{layer.use}</li>
    {/each}
  </ul>
</Specimen>

<Specimen id="mirage/motion-tokens">
  <div data-el="mirage/motion-tokens" class="grid grid-cols-1 gap-3 sm:grid-cols-2">
    {#each MOTION as motion (motion.token)}
      <div class="{cell} flex items-center gap-4">
        <span class="grid size-10 shrink-0 place-items-center rounded-full bg-violet-400/30 ring-1 ring-violet-400/70">
          {#if motion.token === 'animate-spin'}
            <span class="size-5 animate-spin rounded-full border-2 border-violet-400 border-t-transparent"></span>
          {:else if motion.token === 'animate-ping'}
            <span class="relative flex size-3"><span class="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75"></span><span class="relative inline-flex size-3 rounded-full bg-emerald-500"></span></span>
          {:else if motion.token === 'animate-pulse'}
            <span class="size-5 animate-pulse rounded bg-violet-400/70"></span>
          {:else if motion.token === 'animate-bounce-x'}
            <span class="animate-bounce-x text-violet-400">→</span>
          {:else}
            <span class="size-2 rounded-full bg-violet-400"></span>
          {/if}
        </span>
        <div class="min-w-0">
          <code class={code}>{motion.token}</code>
          <p class="text-sm text-gray-700 dark:text-slate-300">{motion.use}</p>
        </div>
      </div>
    {/each}
  </div>
</Specimen>

<Specimen id="mirage/duo-icon">
  <div class="icon-duo grid grid-cols-2 gap-3 xs:grid-cols-3 sm:grid-cols-4 lg:grid-cols-6">
    {#each DUO_ICON_NAMES as name (name)}
      <div class="{cell} flex flex-col items-center gap-2">
        <DuoIcon {name} class="size-8" />
        <span class="text-xs text-gray-700 dark:text-slate-300">{DUO_ICONS[name].label}</span>
        <code class="text-[11px] text-gray-500 dark:text-zinc-500">{name}</code>
      </div>
    {/each}
  </div>
</Specimen>

<Specimen id="mirage/icon">
  <div class="flex flex-wrap items-center gap-5 text-2xl text-gray-700 dark:text-slate-300">
    {#each ['arrow-right', 'chevron-down', 'check', 'xmark', 'magnifying-glass', 'bars', 'copy', 'lock', 'bell', 'camera', 'triangle-exclamation', 'circle-info', 'star', 'heart', 'play', 'gear'] as name (name)}
      <span class="flex flex-col items-center gap-1"><Icon {name} /><code class="text-[11px] text-gray-500 dark:text-zinc-500">{name}</code></span>
    {/each}
    <span class="flex flex-col items-center gap-1"><Icon name="star" variant="regular" /><code class="text-[11px] text-gray-500 dark:text-zinc-500">regular</code></span>
  </div>
</Specimen>
