<script>
  // mirage/hero-device-stage - Geräte-Attrappe des Startseiten-Kopfs (Vorgabe D2), selbst gezeichnet:
  // Laptop als SVG (400 px, ab 2xl 500 px), darauf mittig ein echtes HTML-Fenster 280 x 160 px mit Titelleiste
  // und Ampelpunkten, das mitskaliert (60 %, ab 400 px 75 %, ab 448 px 100 %, ab 2xl 120 %), rechts unten
  // überlappend ein Telefon als SVG. Dunkel werden beide Geräte gedämpft (Helligkeit 80 %, Kontrast 150 %).
  // screen ersetzt den Bildschirminhalt des Fensters (Standard: neutrale App-Fläche, hell und dunkel).
  /** @type {{ windowTitle?: string, screen?: import('svelte').Snippet, class?: string }} */
  let { windowTitle = 'Meine App', screen, class: className = '' } = $props();

  const uid = $props.id();
</script>

<div data-el="mirage/hero-device-stage" class={['flex items-end justify-center', className]}>
  <div class="grid w-100 2xl:w-125">
    <svg
      class="relative z-0 w-full self-center justify-self-center [grid-area:1/-1] dark:brightness-80 dark:contrast-150"
      viewBox="0 0 400 250"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="{uid}-lid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#d9dce1" />
          <stop offset="1" stop-color="#b4b8bf" />
        </linearGradient>
        <linearGradient id="{uid}-deck" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#e7e9ec" />
          <stop offset="0.55" stop-color="#c3c7cd" />
          <stop offset="1" stop-color="#8f949c" />
        </linearGradient>
        <linearGradient id="{uid}-glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#ffffff" stop-opacity="0.08" />
          <stop offset="0.5" stop-color="#ffffff" stop-opacity="0" />
        </linearGradient>
      </defs>
      <ellipse cx="200" cy="242" rx="182" ry="5" fill="#000000" opacity="0.14" />
      <rect x="43" y="3" width="314" height="215" rx="14" fill="url(#{uid}-lid)" />
      <rect x="46" y="6" width="308" height="209" rx="11.5" fill="#101114" />
      <rect x="52" y="13" width="296" height="196" rx="4" fill="#050506" />
      <rect x="52" y="13" width="296" height="196" rx="4" fill="url(#{uid}-glass)" />
      <circle cx="200" cy="9.5" r="1.4" fill="#2c2f35" />
      <rect x="43" y="214" width="314" height="4" fill="#3a3d43" />
      <path d="M6 218h388v5.5c0 5-3.8 9.2-8.8 10L378 235H22l-7.2-1.5C9.8 232.7 6 228.5 6 223.5V218Z" fill="url(#{uid}-deck)" />
      <path d="M168 218h64v2.2a2.8 2.8 0 0 1-2.8 2.8h-58.4a2.8 2.8 0 0 1-2.8-2.8V218Z" fill="#a9adb4" />
    </svg>
    <div
      class="relative -top-3 z-1 flex h-40 w-70 scale-60 flex-col self-center justify-self-center overflow-hidden rounded-md [grid-area:1/-1] 2xs:scale-75 xs:scale-100 2xl:scale-120"
    >
      <div class="relative flex h-3 items-center bg-gray-800 px-1">
        <div class="flex items-center gap-[3px]">
          <div class="size-[3px] rounded-full bg-green-400"></div>
          <div class="size-[3px] rounded-full bg-amber-400"></div>
          <div class="size-[3px] rounded-full bg-red-400"></div>
        </div>
        <div class="absolute top-1/2 right-1/2 translate-x-1/2 -translate-y-1/2 text-[5px] text-gray-300">{windowTitle}</div>
      </div>
      <div class="grid grow place-items-center bg-[#fdfdfc] dark:bg-[#0a0a0a]">
        {#if screen}
          {@render screen()}
        {:else}
          <div class="flex w-55 flex-col items-center gap-2" aria-hidden="true">
            <div class="size-6 rounded-lg bg-gradient-to-br from-cyan-300 to-indigo-400 dark:from-cyan-500 dark:to-indigo-600"></div>
            <div class="h-1.5 w-24 rounded-full bg-gray-800 dark:bg-gray-200"></div>
            <div class="h-1 w-36 rounded-full bg-gray-300 dark:bg-gray-700"></div>
            <div class="mt-1 grid w-full grid-cols-2 gap-1.5">
              {#each [0, 1] as card (card)}
                <div class="flex flex-col gap-1 rounded-md bg-white p-1.5 ring-1 ring-black/5 dark:bg-white/5 dark:ring-white/10">
                  <div class="h-1 w-8 rounded-full bg-gray-700 dark:bg-gray-300"></div>
                  <div class="h-1 w-full rounded-full bg-gray-200 dark:bg-gray-700"></div>
                  <div class="h-1 w-3/4 rounded-full bg-gray-200 dark:bg-gray-700"></div>
                </div>
              {/each}
            </div>
          </div>
        {/if}
      </div>
    </div>
  </div>
  <svg
    class="relative z-2 -ml-15 w-18 sm:-ml-18 sm:w-23 2xl:-ml-25 2xl:w-30 dark:brightness-80 dark:contrast-150"
    viewBox="0 0 92 190"
    fill="none"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="{uid}-screen" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#bfe6ee" />
        <stop offset="1" stop-color="#7f8fe0" />
      </linearGradient>
    </defs>
    <rect x="0.5" y="40" width="2" height="11" rx="1" fill="#8b9098" />
    <rect x="0.5" y="56" width="2" height="18" rx="1" fill="#8b9098" />
    <rect x="89.5" y="60" width="2" height="26" rx="1" fill="#8b9098" />
    <rect x="2" y="2" width="88" height="186" rx="17" fill="#17181c" stroke="#9a9fa7" stroke-width="2" />
    <rect x="6" y="6" width="80" height="178" rx="13" fill="url(#{uid}-screen)" />
    <rect x="35" y="11" width="22" height="6.5" rx="3.25" fill="#0b0b0d" />
    <rect x="13" y="30" width="38" height="5" rx="2.5" fill="#ffffff" opacity="0.9" />
    <rect x="13" y="39" width="26" height="3" rx="1.5" fill="#ffffff" opacity="0.6" />
    <rect x="13" y="50" width="66" height="44" rx="7" fill="#ffffff" opacity="0.3" />
    <rect x="13" y="100" width="31" height="31" rx="6" fill="#ffffff" opacity="0.25" />
    <rect x="48" y="100" width="31" height="31" rx="6" fill="#ffffff" opacity="0.25" />
    <rect x="13" y="137" width="66" height="9" rx="4.5" fill="#ffffff" opacity="0.2" />
    <rect x="13" y="150" width="66" height="9" rx="4.5" fill="#ffffff" opacity="0.2" />
    <rect x="33" y="176" width="26" height="2.5" rx="1.25" fill="#ffffff" opacity="0.75" />
  </svg>
</div>
