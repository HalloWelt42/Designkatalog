<script>
  // Clipansicht: der gewählte Clip groß. Oben Name, Spur, Lage und Befehle für den Bereich, darunter die Wellenform auf
  // --at-feld (Säulen in --at-text-2, gewählter Bereich --at-wahl, Ein- und Ausblenden als Linien, Abspielkopf in
  // --at-akzent) mit eigener Zeitskala. Klick setzt den Abspielkopf, Ziehen wählt einen Bereich. Tastatur: Pfeile
  // ±0,1 s (Umschalt erweitert den Bereich), Entf löscht den Bereich, Esc hebt ihn auf.
  import { Button, EmptyState, QUIET } from '@designkatalog/atelier';
  import { projekt } from '../lib/projekt.svelte.js';
  import { zeitText } from '../data.js';

  let breite = $state(0);
  /** @type {HTMLDivElement | undefined} */
  let flaeche = $state();
  /** @type {{ x: number, t: number, zieht: boolean } | null} */
  let zug = null;

  const g = $derived(projekt.gewaehlt);
  const c = $derived(g?.clip);
  const n = $derived(c ? Math.max(1, c.wave.length) : 1);
  const anteil = (/** @type {number} */ t) => (c ? (t - c.start) / c.length : 0);
  const kopf = $derived(c && projekt.playhead >= c.start && projekt.playhead <= c.start + c.length ? anteil(projekt.playhead) : null);
  const bereich = $derived(c && projekt.bereich ? { von: anteil(projekt.bereich.start), bis: anteil(projekt.bereich.ende) } : null);
  const saeulen = $derived(c ? c.wave.map((/** @type {number} */ v, /** @type {number} */ i) => `M${i + 0.5},${50 - v * 47} V${50 + v * 47}`).join(' ') : '');

  /** Teilung der Zeitskala: mindestens 64 px zwischen zwei Zahlen */
  const marken = $derived.by(() => {
    if (!c || !breite) return [];
    const proSek = breite / c.length;
    const schritt = [0.5, 1, 2, 5, 10, 15, 30, 60].find((s) => s * proSek >= 64) ?? 120;
    const out = [];
    for (let t = Math.ceil(c.start / schritt) * schritt; t <= c.start + c.length; t += schritt) out.push(t);
    return out;
  });
  // Schritte unter einer Sekunde brauchen die Zehntel, sonst stünde jede Sekunde zweimal an der Skala
  const zehntel = $derived(marken.length > 1 && marken[1] - marken[0] < 1);

  /** @param {PointerEvent} e */
  const zeitBei = (e) => {
    if (!c || !flaeche) return 0;
    const r = flaeche.getBoundingClientRect();
    return c.start + Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) * c.length;
  };

  /** @param {PointerEvent} e */
  function down(e) {
    if (e.button !== 0 || !flaeche) return;
    flaeche.focus();
    flaeche.setPointerCapture(e.pointerId);
    zug = { x: e.clientX, t: zeitBei(e), zieht: false };
  }
  /** @param {PointerEvent} e */
  function move(e) {
    if (!zug) return;
    if (!zug.zieht && Math.abs(e.clientX - zug.x) < 4) return;
    zug.zieht = true;
    const t = zeitBei(e);
    projekt.bereich = { start: Math.min(zug.t, t), ende: Math.max(zug.t, t) };
  }
  /** @param {PointerEvent} e */
  function up(e) {
    if (!zug) return;
    if (!zug.zieht) {
      projekt.springe(zeitBei(e));
      projekt.bereich = null;
    }
    zug = null;
  }

  /** @param {KeyboardEvent} e */
  function key(e) {
    if (!c) return;
    const d = { ArrowLeft: -0.1, ArrowRight: 0.1 }[e.key];
    if (d) {
      e.preventDefault();
      e.stopPropagation();
      const alt = projekt.playhead;
      const neu = Math.max(c.start, Math.min(c.start + c.length, alt + d * (e.altKey ? 10 : 1)));
      if (e.shiftKey) {
        const b = projekt.bereich ?? { start: alt, ende: alt };
        const anker = Math.abs(b.start - alt) < 0.05 ? b.ende : b.start;
        projekt.bereich = { start: Math.min(anker, neu), ende: Math.max(anker, neu) };
      }
      projekt.springe(neu);
    } else if ((e.key === 'Delete' || e.key === 'Backspace') && projekt.bereich) {
      e.preventDefault();
      e.stopPropagation();
      projekt.bereichLoeschen();
    } else if (e.key === 'Escape' && projekt.bereich) {
      e.preventDefault();
      e.stopPropagation();
      projekt.bereich = null;
    }
  }
</script>

<div data-el="atelier/tonschnitt-clipansicht" class="flex h-full min-h-0 flex-col gap-at-l4">
  {#if g && c}
    <div class="flex min-w-0 flex-wrap items-center gap-x-at-l10 gap-y-at-l2">
      <span class="font-semibold">{c.name}</span>
      <span class={QUIET}>{g.spur.name}</span>
      <span class="font-at-zahl text-at-zahl whitespace-nowrap">{zeitText(c.start)} bis {zeitText(c.start + c.length)}</span>
      {#if projekt.bereich}
        <span class="font-at-zahl text-at-zahl whitespace-nowrap text-at-text-2">Bereich {zeitText(projekt.bereich.start)} bis {zeitText(projekt.bereich.ende)}</span>
      {:else}
        <span class={QUIET}>Ziehen wählt einen Bereich</span>
      {/if}
      <span class="ml-auto flex flex-wrap gap-at-l4">
        <Button size="sm" icon="repeat" disabled={!!projekt.grund.bereich} reason={projekt.grund.bereich ?? undefined} onclick={() => projekt.bereichAlsSchleife()}>Als Schleife</Button>
        <Button size="sm" variant="danger" icon="scissors" disabled={!!projekt.grund.bereich} reason={projekt.grund.bereich ?? undefined} onclick={() => projekt.bereichLoeschen()}>Bereich löschen</Button>
      </span>
    </div>
    <div
      bind:this={flaeche}
      bind:clientWidth={breite}
      role="slider"
      tabindex="0"
      aria-label="Wellenform {c.name}: Klick setzt den Abspielkopf, Ziehen wählt einen Bereich"
      aria-valuemin={c.start}
      aria-valuemax={c.start + c.length}
      aria-valuenow={Math.round(projekt.playhead * 10) / 10}
      aria-valuetext={zeitText(projekt.playhead)}
      onpointerdown={down}
      onpointermove={move}
      onpointerup={up}
      onpointercancel={() => (zug = null)}
      onkeydown={key}
      class="relative min-h-[calc(5rem*var(--at-faktor))] flex-1 cursor-text touch-none overflow-hidden border border-at-rand bg-at-feld outline-none select-none focus-visible:bg-at-flaeche-2"
    >
      <div class="absolute inset-x-0 top-0 h-at-lineal bg-at-lineal-grund font-at-zahl text-at-skala text-at-text-3 shadow-[inset_0_-1px_0_var(--at-rand)]" aria-hidden="true">
        {#each marken as t (t)}
          <span class="absolute bottom-0 h-full w-px bg-at-text-3" style:left="{anteil(t) * 100}%"></span>
          <span class="absolute top-px pl-at-l2 whitespace-nowrap" style:left="{anteil(t) * 100}%">{zeitText(t, zehntel)}</span>
        {/each}
      </div>
      <svg class="absolute inset-x-0 bottom-0 top-at-lineal h-[calc(100%-var(--at-lineal))] w-full" viewBox="0 0 {n} 100" preserveAspectRatio="none" aria-hidden="true">
        {#if bereich}
          <rect x={bereich.von * n} y="0" width={Math.max(0.5, (bereich.bis - bereich.von) * n)} height="100" class="fill-at-wahl" />
        {/if}
        <line x1="0" y1="50" x2={n} y2="50" class="stroke-at-rand-stark" stroke-width="1" vector-effect="non-scaling-stroke" />
        <path d={saeulen} class="stroke-at-text-2" stroke-width="1" vector-effect="non-scaling-stroke" />
        {#if c.fadeIn > 0}
          {@const x = (c.fadeIn / c.length) * n}
          <path d="M0,50 L{x},2 M0,50 L{x},98" class="fill-none stroke-at-text" stroke-width="1" vector-effect="non-scaling-stroke" />
        {/if}
        {#if c.fadeOut > 0}
          {@const x = n - (c.fadeOut / c.length) * n}
          <path d="M{n},50 L{x},2 M{n},50 L{x},98" class="fill-none stroke-at-text" stroke-width="1" vector-effect="non-scaling-stroke" />
        {/if}
      </svg>
      {#if kopf !== null}
        <span class="pointer-events-none absolute inset-y-0 w-px bg-at-akzent" style:left="{kopf * 100}%" aria-hidden="true"></span>
      {/if}
    </div>
  {:else}
    <EmptyState icon="wave-square" text="Noch kein Clip gewählt. Einen Clip in der Zeitleiste anklicken, dann erscheint er hier groß." />
  {/if}
</div>
