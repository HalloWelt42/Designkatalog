<script>
  // Bühne der Ansicht: zeigt die Demo im gewählten Gerät des Bereichs (tools/bereiche.json).
  // Ein Gerät mit fills (Rechner, Monitor) füllt die Bühne in echter Breite, die anderen stehen in fester Gerätegröße,
  // verkleinert, wenn die Bühne zu klein ist. "Alle" stellt die Geräte des Bereichs nebeneinander.
  import { ALLE } from '../shared/bereich.js';
  import { view, demoSrc, currentDevices } from './view-state.svelte.js';

  let stageWidth = $state(0);
  let stageHeight = $state(0);

  const PAD = 24; // Innenrand der Bühne
  const GAP = 24; // fester Abstand zwischen Geräten (wird nicht verkleinert)
  const LABEL = 28; // Beschriftung über dem Gerät
  const BEZEL = 8; // Geräterand (Schatten-Ring) je Seite

  const sized = (device) => {
    const turn = view.landscape && device.rotatable;
    return { ...device, w: turn ? device.height : device.width, h: turn ? device.width : device.height };
  };

  const device = $derived(currentDevices().find((d) => d.id === view.device));
  const fills = $derived(device?.fills ?? false);

  const frames = $derived.by(() => {
    if (fills) return [];
    const chosen = currentDevices()
      .filter((d) => view.device === ALLE || d.id === view.device)
      .map(sized);
    // Nur die Geräte selbst werden verkleinert; Innenrand, Abstände und Geräterand bleiben fest.
    const sumW = chosen.reduce((sum, d) => sum + d.w, 0);
    const fixedW = PAD * 2 + GAP * (chosen.length - 1) + BEZEL * 2 * chosen.length;
    const maxH = Math.max(...chosen.map((d) => d.h));
    const fixedH = PAD * 2 + LABEL + BEZEL * 2;
    const scale = Math.min(1, (stageWidth - fixedW) / sumW, (stageHeight - fixedH) / maxH);
    return chosen.map((d) => ({ ...d, scale: Math.max(0.1, scale) }));
  });
</script>

<div class="stage" bind:clientWidth={stageWidth} bind:clientHeight={stageHeight}>
  {#if fills}
    <iframe class="full" src={demoSrc()} title="Seite im {device.title}" allow="clipboard-write"></iframe>
  {:else}
    <div class="frames" style:gap="{GAP}px">
      {#each frames as frame (frame.id)}
        <figure class="frame">
          <figcaption style:width="{frame.w * frame.scale}px" title="{frame.title} · {frame.w} × {frame.h}">
            <i class="fa-solid {frame.icon}" aria-hidden="true"></i>
            {frame.title} · {frame.w} × {frame.h}{#if frame.scale < 1} · {Math.round(frame.scale * 100)}%{/if}
          </figcaption>
          <div class="device {frame.id}" class:fills={frame.fills} style:width="{frame.w * frame.scale}px" style:height="{frame.h * frame.scale}px">
            <iframe
              src={demoSrc()}
              title="Seite im {frame.title}"
              allow="clipboard-write"
              style:width="{frame.w}px"
              style:height="{frame.h}px"
              style:transform="scale({frame.scale})"
            ></iframe>
          </div>
        </figure>
      {/each}
    </div>
  {/if}
</div>

<style>
  .stage {
    position: relative;
    flex: 1;
    min-height: 0;
    overflow: auto;
    background:
      radial-gradient(circle at 1px 1px, color-mix(in srgb, var(--muted) 30%, transparent) 1px, transparent 0) 0 0 / 22px 22px,
      var(--bg);
  }
  .full {
    display: block;
    width: 100%;
    height: 100%;
    border: 0;
    background: var(--surface);
  }
  .frames {
    display: flex;
    align-items: flex-start;
    /* safe: bei Überbreite links beginnen statt links abzuschneiden */
    justify-content: safe center;
    min-height: 100%;
    padding: 24px;
  }
  .frame {
    display: grid;
    gap: 0.4rem;
    margin: 0;
    padding: 0 8px;
  }
  figcaption {
    overflow: hidden;
    text-overflow: ellipsis;
    height: 22px;
    color: var(--muted);
    font-size: 0.9375rem;
    font-weight: 600;
    white-space: nowrap;
  }
  .device {
    position: relative;
    overflow: hidden;
    border-radius: 18px;
    background: #000;
    box-shadow:
      0 0 0 1px var(--line),
      0 0 0 6px color-mix(in srgb, var(--surface) 80%, #000),
      0 24px 60px -20px rgb(0 0 0 / 0.55);
  }
  .device.phone {
    border-radius: 28px;
  }
  .device.fills {
    border-radius: 10px;
  }
  .device iframe {
    position: absolute;
    top: 0;
    left: 0;
    border: 0;
    transform-origin: top left;
    background: #fff;
  }
</style>
