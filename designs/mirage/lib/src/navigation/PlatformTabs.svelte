<script>
  // mirage/platform-tabs - Plattform-Umschalter (E7): große dunkle Reiter (220 x 60 px, ab 2xl 68 px,
  // Radius 24 px) mit Verlaufsschrift, drei Punkten, die sich beim Überfahren umformen, und zwei
  // wandernden Leuchtflecken (nur dunkel farbig). Gewählter Reiter voll sichtbar mit farbigem Ring,
  // die anderen gedämpft. Akzent je Reiter Cyan oder Violett. Pfeiltasten, Pos1 und Ende wechseln.
  import { FOCUS_RING } from '../overlays/classes.js';
  import { rovingIndex } from './roving.js';

  /**
   * @typedef {{ value: string, label: string, accent?: 'cyan' | 'violet', controls?: string }} PlatformTab
   * @type {{ tabs: PlatformTab[], value?: string, onchange?: (value: string) => void, label?: string, caption?: string, class?: string }}
   */
  let { tabs, value = $bindable(), onchange, label = 'Plattform wählen', caption = '', class: className = '' } = $props();

  const accents = {
    cyan: { ring: 'ring-2 ring-cyan-400/70', text: 'from-white to-cyan-300', blobA: 'dark:bg-blue-500/30', blobB: 'dark:bg-cyan-500/30' },
    violet: { ring: 'ring-2 ring-violet-400/70', text: 'from-white to-violet-300', blobA: 'dark:bg-violet-500/30', blobB: 'dark:bg-purple-500/30' },
  };

  /** @type {HTMLButtonElement[]} */ const buttons = [];
  const current = $derived(Math.max(0, tabs.findIndex((tab) => tab.value === value)));

  function select(index) {
    value = tabs[index].value;
    onchange?.(tabs[index].value);
  }

  function keydown(event, index) {
    const next = rovingIndex(event, index, tabs.length);
    if (next === -1) return;
    select(next);
    buttons[next]?.focus();
  }
</script>

<div data-el="mirage/platform-tabs" class={['mx-auto flex w-full max-w-md flex-col items-center gap-3', className]}>
  {#if caption}<p class="text-sm font-medium text-gray-600 dark:text-slate-400">{caption}</p>{/if}
  <div role="tablist" aria-label={label} class="flex w-full flex-col items-center gap-3 sm:flex-row sm:justify-center">
    {#each tabs as tab, i (tab.value)}
      {@const accent = accents[tab.accent ?? (i % 2 ? 'violet' : 'cyan')]}
      <div class="w-full max-w-55 transition duration-300">
        <button
          bind:this={buttons[i]}
          type="button"
          role="tab"
          aria-selected={i === current}
          aria-controls={tab.controls}
          tabindex={i === current ? 0 : -1}
          class={[
            'group relative isolate z-0 flex h-15 w-full items-center justify-between gap-3 overflow-hidden rounded-3xl bg-gray-900 px-5 leading-snug text-white transition duration-200 ease-in-out will-change-transform hover:bg-gray-800 2xl:h-17 2xl:px-7 dark:bg-haiti dark:hover:bg-indigo-900/50',
            i === current ? ['opacity-100', accent.ring] : 'opacity-55 hover:opacity-85',
            FOCUS_RING,
          ]}
          onclick={() => select(i)}
          onkeydown={(event) => keydown(event, i)}
        >
          <div class={['bg-gradient-to-br bg-clip-text text-transparent duration-500 ease-in-out will-change-transform group-hover:translate-x-1 2xl:text-lg', accent.text]}>
            {tab.label}
          </div>
          <div class="flex items-center gap-1" aria-hidden="true">
            <div class="flex flex-col gap-2">
              <div class="size-1 rounded-full bg-current opacity-50 transition duration-500 ease-in-out will-change-transform group-hover:translate-x-2 group-hover:translate-y-1.5 group-hover:opacity-100"></div>
              <div class="size-1 rounded-full bg-current opacity-50 transition duration-500 ease-in-out will-change-transform group-hover:-translate-y-3"></div>
            </div>
            <div class="size-1 rounded-full bg-current transition duration-500 ease-in-out will-change-transform group-hover:-translate-x-2 group-hover:translate-y-1.5 group-hover:opacity-50"></div>
          </div>
          <div class={['blob-a absolute -bottom-12 left-14 -z-10 h-20 w-44 rounded-full bg-transparent blur-xl will-change-transform', accent.blobA]} aria-hidden="true"></div>
          <div class={['blob-b absolute -bottom-12 -left-5 -z-20 h-20 w-44 rounded-full bg-transparent blur-xl will-change-transform', accent.blobB]} aria-hidden="true"></div>
        </button>
      </div>
    {/each}
  </div>
</div>

<style>
  /* Leuchtflecken wandern endlos (Vorgabe 3.7, power1.inOut): A 10 s, B 5 s */
  @media (prefers-reduced-motion: no-preference) {
    .blob-a {
      animation: mirage-tab-blob-a 10s cubic-bezier(0.455, 0.03, 0.515, 0.955) infinite;
    }
    .blob-b {
      animation: mirage-tab-blob-b 5s cubic-bezier(0.455, 0.03, 0.515, 0.955) infinite;
    }
  }
  @keyframes mirage-tab-blob-a {
    0% {
      translate: 0 0;
      scale: 1;
      rotate: 0deg;
    }
    33.333% {
      translate: 20px 3.333px;
    }
    50% {
      translate: -40px 5px;
      scale: 0.7;
      rotate: 10deg;
    }
    66.667% {
      translate: -100px 3.333px;
    }
    100% {
      translate: 0 0;
      scale: 1;
      rotate: 0deg;
    }
  }
  @keyframes mirage-tab-blob-b {
    0%,
    100% {
      translate: 0 0;
      scale: 1;
    }
    50% {
      translate: -10px 10px;
      scale: 1.2;
    }
  }
</style>
