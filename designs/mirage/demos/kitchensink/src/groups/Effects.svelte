<script>
  import {
    Reveal,
    LightBeams,
    LightCone,
    LightStreaks,
    GlowBlob,
    GlowRing,
    GradientText,
    ShineText,
    FadeMask,
    BlueprintGrid,
    DashedLine,
    DashedBorder,
    GridBackdrop,
    DiamondDivider,
    CornerFrame,
    SparkleTwinkle,
    ColorLadder,
  } from '@designkatalog/mirage';
  import Specimen from '../Specimen.svelte';

  // Zählt hoch, damit die Einblendungen per {#key} neu starten
  let round = $state(0);

  const reveals = [
    { label: 'x -10, 0.7 s, power2.out', props: { x: -10 } },
    { label: 'y 10, 0.5 s, power2.out', props: { y: 10, duration: 0.5 } },
    { label: 'scale 0.95, 0.8 s, back.out(1.2)', props: { scale: 0.95, duration: 0.8, ease: 'back.out(1.2)' } },
    { label: 'y 30, 0.8 s, power3.out, 0.2 s später', props: { y: 30, duration: 0.8, delay: 0.2, ease: 'power3.out' } },
    { label: 'scale 0, rotate -10, back.out(2), ohne Deckkraft', props: { scale: 0, rotate: -10, fade: false, duration: 0.6, ease: 'back.out(2)' } },
    { label: 'x -50, 0.7 s, circOut', props: { x: -50, ease: 'circOut' } },
  ];

  const tones = ['ink', 'blue', 'purple', 'spotlight', 'sky', 'emerald'];
  const masks = [
    ['y', 'oben und unten ab 75 %'],
    ['x', 'seitlich ab 70 %'],
    ['left', 'nach links ab 30 %'],
    ['right', 'nach rechts ab 30 %'],
    ['top', 'nach oben auslaufend'],
    ['bottom', 'nach unten auslaufend'],
    ['radial', 'radial ab 50 %, Mitte oben'],
  ];
  const stage = 'relative isolate z-0 h-72 overflow-hidden rounded-2xl bg-gradient-to-t from-[#E0E5EB] to-[#F9F9F9] ring-1 ring-zinc-200/50 dark:from-slate-950 dark:to-slate-900 dark:ring-slate-800';
  const pattern = 'h-24 w-full rounded-lg bg-gradient-to-r from-violet-400 via-cyan-400 to-emerald-400';
</script>

<Specimen id="mirage/reveal">
  <div class="space-y-6">
    <button
      type="button"
      onclick={() => (round += 1)}
      class="inline-flex items-center gap-2 rounded-xl bg-zinc-800 px-5 py-2.5 text-sm font-medium text-white transition duration-200 hover:bg-zinc-900 focus-visible:ring-2 focus-visible:ring-indigo-400/70 focus-visible:outline-none dark:bg-white dark:text-black dark:hover:bg-zinc-200"
    >
      Erneut abspielen
    </button>
    {#key round}
      <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {#each reveals as item (item.label)}
          <Reveal {...item.props} class="rounded-2xl bg-white p-5 text-sm text-gray-700 ring-1 ring-black/5 dark:bg-slate-950/40 dark:text-zinc-300 dark:ring-white/10">
            {item.label}
          </Reveal>
        {/each}
      </div>
      <Reveal targets="children" y={10} scale={0.8} ease="backOut" stagger={0.1} class="grid grid-cols-3 gap-3 sm:grid-cols-6">
        {#each { length: 6 }, i (i)}
          <div class="grid h-16 place-items-center rounded-xl bg-[#cbe7d8] text-sm font-medium text-gray-800 dark:bg-slate-800 dark:text-white">
            Kind {i + 1}
          </div>
        {/each}
      </Reveal>
    {/key}
  </div>
</Specimen>

<Specimen id="mirage/light-beams">
  <div class={stage}>
    <LightBeams corner="top-right" />
    <LightBeams corner="bottom-left" />
    <GlowBlob tone="emerald" size={70} blur={100} class="-top-20 -right-20 -z-19" />
  </div>
</Specimen>

<Specimen id="mirage/light-cone">
  <div class={stage}>
    <LightCone class="top-10 -left-30 -z-17" />
    <GlowBlob tone="cyan" size={100} blur={100} class="-bottom-50 -left-20 -z-20" />
  </div>
</Specimen>

<Specimen id="mirage/light-streaks">
  <div class="group relative z-0 grid h-48 max-w-72 place-items-center overflow-hidden rounded-2xl bg-gray-100 px-4 text-center ring-1 ring-black/5 dark:bg-mirage dark:ring-white/10">
    <LightStreaks />
    <SparkleTwinkle motion="ping" class="absolute top-6 right-3 z-10 w-4 -rotate-7 text-white dark:w-3 dark:text-slate-300" />
    <SparkleTwinkle motion="spin" class="absolute top-3 right-14 z-10 w-3 rotate-5 text-white dark:w-2 dark:text-slate-300" />
    <SparkleTwinkle motion="pulse" class="absolute top-2.5 right-7.5 z-10 w-2.5 text-white dark:w-2 dark:text-slate-300" />
    <p class="text-sm font-medium text-gray-700 dark:text-zinc-300">Karte mit Lichtstreifen</p>
  </div>
</Specimen>

<Specimen id="mirage/glow-blob">
  <div class="grid grid-cols-1 gap-4 sm:grid-cols-3">
    <div class="relative isolate h-48 overflow-hidden rounded-2xl bg-white dark:bg-slate-950">
      <GlowBlob tone="emerald" size={60} blur="3xl" class="top-4 left-4" />
      <span class="absolute bottom-3 left-4 text-xs text-gray-500 dark:text-zinc-400">emerald, ruhig</span>
    </div>
    <div class="relative isolate h-48 overflow-hidden rounded-2xl bg-white dark:bg-slate-950">
      <GlowBlob tone="violet" size={40} blur={60} drift={{ x: 50, y: -30, duration: 8 }} class="top-16 left-2" />
      <GlowBlob tone="fuchsia" size={40} blur={60} drift={{ x: -40, y: 20, duration: 6 }} class="right-2 bottom-2" />
      <span class="absolute bottom-3 left-4 text-xs text-gray-500 dark:text-zinc-400">violet und fuchsia, treibend</span>
    </div>
    <div class="relative isolate h-48 overflow-hidden rounded-2xl bg-white dark:bg-slate-950">
      <GlowBlob tone="orange" size={40} blur={60} drift={{ scale: 1.2, duration: 4 }} class="top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
      <span class="absolute bottom-3 left-4 text-xs text-gray-500 dark:text-zinc-400">orange, pulsierend</span>
    </div>
  </div>
</Specimen>

<Specimen id="mirage/glow-ring">
  <div class="flex flex-wrap items-center gap-8">
    <GlowRing as="a" href="#ring" class="px-4 py-2 text-sm"><span class="font-medium">Beschriftung</span></GlowRing>
    <GlowRing as="a" href="#ring" class="px-6 py-3"><span class="font-medium">Größere Pille</span></GlowRing>
    <GlowRing shape="card" class="w-64 p-6">
      <span class="block text-sm text-gray-700 dark:text-zinc-300">Rechteckige Fläche mit umlaufendem Farbbogen.</span>
    </GlowRing>
  </div>
</Specimen>

<Specimen id="mirage/gradient-text">
  <div class="space-y-4">
    {#each tones as tone (tone)}
      <div class="flex flex-wrap items-baseline gap-4">
        <GradientText {tone} class="min-w-0 text-4xl font-bold tracking-tighter sm:text-5xl">Verlauf {tone}</GradientText>
      </div>
    {/each}
    <div class="flex flex-wrap gap-4 rounded-2xl bg-gray-900 p-5 dark:bg-haiti">
      <GradientText tone="cyan" class="text-lg">Taste cyan</GradientText>
      <GradientText tone="violet" class="text-lg">Taste violet</GradientText>
    </div>
  </div>
</Specimen>

<Specimen id="mirage/shine-text">
  <ShineText class="text-lg tracking-tight"><b>Titel:</b> ein Glanz läuft durch die Schrift</ShineText>
</Specimen>

<Specimen id="mirage/fade-mask">
  <div class="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
    {#each masks as [edge, label] (edge)}
      <div>
        <FadeMask {edge}><div class={pattern}></div></FadeMask>
        <p class="mt-2 text-xs text-gray-500 dark:text-zinc-400">edge="{edge}": {label}</p>
      </div>
    {/each}
    <div>
      <a href="#menue" class="group block rounded-lg bg-white p-3 ring-1 ring-black/5 dark:bg-slate-950/40 dark:ring-white/10">
        <span class="block text-sm font-medium">Menüeintrag</span>
        <FadeMask edge="hover" as="span" class="block truncate text-xs text-gray-500 dark:text-zinc-400">
          Untertitel läuft beim Überfahren nach rechts aus
        </FadeMask>
      </a>
      <p class="mt-2 text-xs text-gray-500 dark:text-zinc-400">edge="hover": beim Überfahren</p>
    </div>
  </div>
</Specimen>

<Specimen id="mirage/blueprint-grid">
  <div class="relative h-64 overflow-hidden rounded-2xl bg-gray-200/60 p-8 dark:bg-mirage">
    <BlueprintGrid />
    <div class="relative z-10 pl-5">
      <p class="text-lg text-gray-600 dark:text-zinc-400">Überzeile</p>
      <p class="text-2xl font-bold text-gray-800 dark:text-white">Zeichenblatt</p>
    </div>
  </div>
</Specimen>

<Specimen id="mirage/dashed-line">
  <div class="flex h-32 items-center gap-8">
    <div class="w-64"><DashedLine /></div>
    <DashedLine orientation="vertical" />
    <div class="w-40 text-gray-500"><DashedLine class="text-violet-400 dark:text-violet-400/60" /></div>
  </div>
</Specimen>

<Specimen id="mirage/dashed-border">
  <div class="flex flex-wrap gap-6">
    <DashedBorder class="grid w-60 max-w-full place-items-center gap-2 px-2 pt-3.5 pb-4.5">
      <div class="grid w-full place-items-center rounded-lg bg-gray-200 px-2 py-6 text-xs dark:bg-gray-800">Schicht</div>
    </DashedBorder>
    <DashedBorder class="grid w-60 max-w-full place-items-center gap-2 px-3 pt-3.5 pb-4.5">
      <div class="grid w-full grid-cols-2 gap-2">
        <div class="grid place-items-center rounded-lg bg-purple-200 px-3 py-7 text-xs dark:bg-violet-400/60">Teil A</div>
        <div class="grid place-items-center rounded-lg bg-[#d7f7a0] px-3 py-7 text-xs dark:bg-teal-300/70">Teil B</div>
      </div>
    </DashedBorder>
  </div>
</Specimen>

<Specimen id="mirage/grid-backdrop">
  <div class="relative z-0 grid h-56 place-items-center overflow-hidden rounded-xl bg-gradient-to-br from-[#F9F9F9] via-white to-[#F9F9F9] dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
    <GridBackdrop />
    <p class="text-sm font-medium text-gray-700 dark:text-slate-300">Inhalt über dem Raster</p>
  </div>
</Specimen>

<Specimen id="mirage/grid-backdrop-radial">
  <div class="relative h-80 overflow-hidden rounded-xl bg-white dark:bg-night">
    <GridBackdrop variant="radial" />
    <p class="relative z-10 pt-24 text-center text-3xl font-bold">Kopf über dem Raster</p>
  </div>
</Specimen>

<Specimen id="mirage/diamond-divider">
  {#key round}
    <DiamondDivider />
  {/key}
</Specimen>

<Specimen id="mirage/corner-frame">
  <div class="relative grid h-56 place-items-center rounded-xl bg-white dark:bg-slate-950">
    <CornerFrame />
    <p class="text-sm text-gray-600 dark:text-slate-300">Fläche mit Eckwinkeln</p>
  </div>
</Specimen>

<Specimen id="mirage/sparkle-twinkle">
  <div class="flex flex-wrap items-end gap-10 text-gray-500 dark:text-zinc-400">
    {#each [['none', 'ruhig'], ['turn', 'dreht'], ['ping', 'blitzt auf'], ['spin', 'kreist'], ['pulse', 'pulsiert']] as [motion, label] (motion)}
      <div class="flex flex-col items-center gap-3">
        <SparkleTwinkle {motion} class="size-8 text-violet-500 dark:text-violet-300" />
        <span class="text-xs">{label}</span>
      </div>
    {/each}
  </div>
</Specimen>

<Specimen id="mirage/color-ladder">
  <div class="flex flex-wrap items-center gap-10">
    <ColorLadder tone="cool" />
    <ColorLadder tone="warm" />
  </div>
</Specimen>
