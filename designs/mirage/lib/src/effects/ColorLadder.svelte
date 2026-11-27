<script>
  // mirage/color-ladder - Farbleiter unter Verlaufstiteln (Vorgabe D9): 10 px Quadrate mit 4 px Rundung,
  // je Ton ein Verlauf mit 70 % Deckkraft. cool: Blau bis Smaragd (4 Töne), warm: Rose bis Indigo (6 Töne).
  /** @type {{ tone?: 'cool' | 'warm', class?: string }} */
  let { tone = 'cool', class: className = '' } = $props();

  const ladders = {
    cool: [
      'from-blue-400/70 to-blue-300/70',
      'from-cyan-400/70 to-cyan-300/70',
      'from-teal-400/70 to-teal-300/70',
      'from-emerald-400/70 to-emerald-300/70',
    ],
    warm: [
      'from-rose-400/70 to-rose-300/70',
      'from-pink-400/70 to-pink-300/70',
      'from-fuchsia-400/70 to-fuchsia-300/70',
      'from-purple-400/70 to-purple-300/70',
      'from-violet-400/70 to-violet-300/70',
      'from-indigo-400/70 to-indigo-300/70',
    ],
  };
</script>

<div data-el="mirage/color-ladder" class={['flex items-center justify-center gap-1', className]} aria-hidden="true">
  {#each ladders[tone] as step (step)}
    <div class={['size-2.5 rounded-sm bg-gradient-to-tl', step]}></div>
  {/each}
</div>
