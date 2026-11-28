<script>
  // Seitenteil atelier/bildbearbeitung-dokument: das Bild aus seinen Ebenen, wie es auf der Leinwand steht. Ebenen
  // von unten nach oben übereinander: Füllung, Bild, Malebene, Form, Text, je mit Lage, Größe, Drehung, Deckkraft,
  // Fläche und Mischmodus. Einstellungsebenen wirken als Filter auf alle Ebenen darunter (SVG-Tonwerttabellen für
  // Kurve und Tonwerte, Faltung für Schärfe, CSS für Licht und Farbe). Gruppen blenden ihre Ebenen mit aus.
  // Maße in Anteilen des Bildes und Schrift in Containerbreite: dieselbe Zeichnung trägt Leinwand und Navigator.
  // Auf der Leinwand (vorschau false) nimmt es die Werkzeuge an: Verschieben (mit Automatisch wählen), Pipette,
  // Pinsel und Radierer (Strich auf eigener Malebene), Text setzen, Hand und Zoom; die Rechteckauswahl bleibt der
  // Arbeitsfläche. Der Zeiger meldet seine Lage in Bildpixeln.
  import { tick } from 'svelte';
  import { Bild } from '@designkatalog/demo-kit';
  import { bildFuer } from '@designkatalog/demo-content';
  import { MISCHMODUS } from '../data.js';
  import { tabellen, schaerfeKern, artVon, wirkungslos } from '../lib/korrektur.js';
  import { kastenVon, trefferBei, schriftVon, PFEIL_PFAD } from '../lib/geometrie.js';
  import { stapel, filterFuer } from '../lib/zeichnung.js';

  /**
   * @type {{
   *   dok: any, praefix: string, vorschau?: boolean, werkzeug?: string, pinsel?: { groesse: number, haerte: number, deckkraft: number },
   *   farbe?: string, automatisch?: boolean, schriftStand?: number,
   *   onzeiger?: (p: { x: number, y: number } | null) => void, onwahl?: (id: string) => void,
   *   onziehen?: (id: string, x: number, y: number, frei: boolean) => void, onziehenende?: () => void,
   *   onpipette?: (p: { x: number, y: number }) => void, ontext?: (p: { x: number, y: number }) => void,
   *   onzoom?: (p: { x: number, y: number }, aus: boolean) => void, onmalstart?: () => string | null,
   *   onmalende?: (id: string, pixel: string) => void, onmeldung?: (text: string) => void
   * }}
   */
  let {
    dok,
    praefix,
    vorschau = false,
    werkzeug = 'verschieben',
    pinsel = { groesse: 40, haerte: 70, deckkraft: 100 },
    farbe = '#e8590c',
    automatisch = true,
    schriftStand = 0,
    onzeiger,
    onwahl,
    onziehen,
    onziehenende,
    onpipette,
    ontext,
    onzoom,
    onmalstart,
    onmalende,
    onmeldung,
  } = $props();

  /** @type {HTMLDivElement} */
  let root;
  /** @type {Record<string, HTMLCanvasElement>} */
  const leinwaende = $state({});
  /** zuletzt selbst geschriebener Stand je Malebene (dann nicht neu zeichnen) */
  const geschrieben = /** @type {Record<string, string | undefined>} */ ({});

  // sichtbare Ebenen mit wirksamer Deckkraft (Gruppen geben weiter), Filter der Einstellungsebenen
  const ebenen = $derived.by(() => {
    void schriftStand;
    return stapel(dok);
  });
  const zeichnung = $derived([...ebenen].reverse().filter((x) => x.kasten && x.sichtbar));
  const filter = $derived(ebenen.filter((x) => x.e.kind === 'einstellung' && x.sichtbar && !wirkungslos({ ...x.e, opacity: x.deck * 100, fill: 100 })));
  const filterVon = (/** @type {number} */ index) => filterFuer(ebenen, index, praefix) || undefined;

  const pct = (/** @type {number} */ v, /** @type {number} */ g) => `${(v / g) * 100}%`;
  const lage = (/** @type {any} */ k) => `left:${pct(k.x, dok.breite)};top:${pct(k.y, dok.hoehe)};width:${pct(k.w, dok.breite)};height:${pct(k.h, dok.hoehe)}`;
  const spiegel = $derived(`scale(${dok.spiegeln?.h ? -1 : 1}, ${dok.spiegeln?.v ? -1 : 1})`);

  // ---------- Malebenen: Pixel aus dem Stand zeichnen (Laden, Rückgängig) ----------
  $effect(() => {
    if (vorschau) return;
    for (const { e } of ebenen) {
      const c = leinwaende[e.id];
      if (!c || e.kind !== 'bild' || e.quelle || e.fuellung) continue;
      if (geschrieben[e.id] === (e.pixel ?? '')) continue;
      geschrieben[e.id] = e.pixel ?? '';
      const ctx = /** @type {CanvasRenderingContext2D} */ (c.getContext('2d'));
      ctx.clearRect(0, 0, c.width, c.height);
      if (e.pixel) {
        const img = new Image();
        img.onload = () => ctx.drawImage(img, 0, 0);
        img.src = e.pixel;
      }
    }
  });

  // ---------- Werkzeuge ----------
  /** Punkt in Bildpixeln (Spiegelung beachtet) @param {PointerEvent} ev */
  function punkt(ev) {
    const r = root.getBoundingClientRect();
    let u = (ev.clientX - r.left) / r.width;
    let v = (ev.clientY - r.top) / r.height;
    if (dok.spiegeln?.h) u = 1 - u;
    if (dok.spiegeln?.v) v = 1 - v;
    return { x: Math.round(u * dok.breite), y: Math.round(v * dok.hoehe) };
  }

  const gewaehlt = $derived(dok.ebenen.find((/** @type {any} */ e) => e.id === dok.auswahl.at(-1)));
  const fixiert = (/** @type {any} */ e) => !!(e?.lock?.alles || e?.lock?.position);

  /** @param {PointerEvent & { currentTarget: HTMLDivElement }} ev */
  async function down(ev) {
    if (vorschau || ev.button !== 0) return;
    const start = punkt(ev);
    const node = ev.currentTarget;
    node.setPointerCapture(ev.pointerId);
    /** @type {((e: PointerEvent) => void) | null} */
    let move = null;
    /** @type {(() => void) | null} */
    let up = null;

    if (werkzeug === 'verschieben') {
      let ziel = gewaehlt;
      if (automatisch) {
        const treffer = trefferBei(dok.ebenen, dok, start);
        if (treffer && treffer.id !== ziel?.id) {
          onwahl?.(treffer.id);
          ziel = treffer;
        }
      }
      if (!ziel || ziel.kind === 'einstellung' || ziel.kind === 'gruppe') return;
      if (fixiert(ziel)) {
        onmeldung?.(`${ziel.name} ist fixiert und lässt sich nicht verschieben.`);
        return;
      }
      const k = kastenVon(ziel, dok);
      const id = ziel.id;
      move = (e) => {
        const p = punkt(e);
        onziehen?.(id, k.x + p.x - start.x, k.y + p.y - start.y, e.altKey);
      };
      up = () => onziehenende?.();
    } else if (werkzeug === 'pipette') {
      onpipette?.(start);
      move = (e) => onpipette?.(punkt(e));
    } else if (werkzeug === 'text') {
      ontext?.(start);
      return;
    } else if (werkzeug === 'zoom') {
      onzoom?.(start, ev.altKey);
      return;
    } else if (werkzeug === 'hand') {
      const flaeche = /** @type {HTMLElement | null} */ (root.closest('[data-el="atelier/canvas"]'));
      if (!flaeche) return;
      const s = { x: ev.clientX, y: ev.clientY, l: flaeche.scrollLeft, t: flaeche.scrollTop };
      move = (e) => {
        flaeche.scrollLeft = s.l - (e.clientX - s.x);
        flaeche.scrollTop = s.t - (e.clientY - s.y);
      };
    } else if (werkzeug === 'pinsel' || werkzeug === 'radierer') {
      const id = onmalstart?.();
      if (!id) return;
      await tick();
      const c = leinwaende[id];
      if (!c) return;
      const strich = malen(c, start, werkzeug === 'radierer');
      move = (e) => strich.weiter(punkt(e));
      up = () => {
        const pixel = strich.ende();
        geschrieben[id] = pixel;
        onmalende?.(id, pixel);
      };
    }
    const cleanup = () => {
      node.removeEventListener('pointermove', onmove);
      node.removeEventListener('pointerup', onup);
      node.removeEventListener('pointercancel', onup);
    };
    const onmove = (/** @type {PointerEvent} */ e) => move?.(e);
    const onup = () => {
      cleanup();
      up?.();
    };
    node.addEventListener('pointermove', onmove);
    node.addEventListener('pointerup', onup);
    node.addEventListener('pointercancel', onup);
  }

  /** Ein Pinselstrich: der ganze Pfad wird je Bewegung neu gezeichnet, damit sich die Deckkraft nicht aufsummiert
   * @param {HTMLCanvasElement} c @param {{ x: number, y: number }} p0 @param {boolean} radieren */
  function malen(c, p0, radieren) {
    const ctx = /** @type {CanvasRenderingContext2D} */ (c.getContext('2d'));
    const vorher = document.createElement('canvas');
    vorher.width = c.width;
    vorher.height = c.height;
    /** @type {CanvasRenderingContext2D} */ (vorher.getContext('2d')).drawImage(c, 0, 0);
    const spur = document.createElement('canvas');
    spur.width = c.width;
    spur.height = c.height;
    const sctx = /** @type {CanvasRenderingContext2D} */ (spur.getContext('2d'));
    const punkte = [p0];
    const weich = ((100 - pinsel.haerte) / 100) * pinsel.groesse * 0.35;
    function zeichne() {
      sctx.clearRect(0, 0, spur.width, spur.height);
      sctx.filter = weich > 0.5 ? `blur(${weich.toFixed(1)}px)` : 'none';
      sctx.strokeStyle = farbe;
      sctx.fillStyle = farbe;
      sctx.lineWidth = Math.max(1, pinsel.groesse - weich);
      sctx.lineCap = 'round';
      sctx.lineJoin = 'round';
      sctx.beginPath();
      sctx.moveTo(punkte[0].x, punkte[0].y);
      for (const p of punkte) sctx.lineTo(p.x, p.y);
      if (punkte.length === 1) sctx.lineTo(p0.x + 0.1, p0.y);
      sctx.stroke();
      ctx.save();
      ctx.clearRect(0, 0, c.width, c.height);
      ctx.drawImage(vorher, 0, 0);
      ctx.globalAlpha = pinsel.deckkraft / 100;
      ctx.globalCompositeOperation = radieren ? 'destination-out' : 'source-over';
      ctx.drawImage(spur, 0, 0);
      ctx.restore();
    }
    zeichne();
    return {
      weiter(/** @type {{ x: number, y: number }} */ p) {
        punkte.push(p);
        zeichne();
      },
      ende: () => c.toDataURL('image/png'),
    };
  }

  const zeiger = $derived(
    vorschau
      ? 'default'
      : ({ verschieben: 'move', pipette: 'crosshair', text: 'text', hand: 'grab', zoom: 'zoom-in', pinsel: 'crosshair', radierer: 'crosshair' })[werkzeug] ?? 'default',
  );
</script>

<!-- Die Leinwand nimmt Zeiger nur für die Werkzeuge an; die Tastatur bedient die Arbeitsfläche darum herum -->
<div
  bind:this={root}
  data-el="atelier/bildbearbeitung-dokument"
  role="presentation"
  class={['absolute inset-0 isolate overflow-hidden [container-type:size]', !vorschau && werkzeug !== 'rechteck' ? 'pointer-events-auto touch-none' : 'pointer-events-none']}
  style:transform={spiegel}
  style:cursor={zeiger}
  onpointerdown={down}
  onpointermove={(e) => !vorschau && onzeiger?.(punkt(e))}
  onpointerleave={() => !vorschau && onzeiger?.(null)}
>
  <svg class="absolute size-0" aria-hidden="true">
    {#each filter as { e, deck } (e.id)}
      {@const w = { ...e, opacity: deck * 100, fill: 100 }}
      <filter id="{praefix}-{e.id}" color-interpolation-filters="sRGB" x="0" y="0" width="100%" height="100%">
        {#if artVon(e) === 'schaerfe'}
          <feConvolveMatrix order="3" kernelMatrix={schaerfeKern(w)} preserveAlpha="true" edgeMode="duplicate" />
        {:else}
          {@const t = tabellen(w)}
          {#if t}
            <feComponentTransfer>
              <feFuncR type="table" tableValues={t[0]} />
              <feFuncG type="table" tableValues={t[1]} />
              <feFuncB type="table" tableValues={t[2]} />
            </feComponentTransfer>
          {/if}
        {/if}
      </filter>
    {/each}
  </svg>

  {#each zeichnung as { e, i, deck, kasten } (e.id)}
    <div
      class="absolute"
      style={lage(kasten)}
      style:opacity={deck}
      style:mix-blend-mode={MISCHMODUS[/** @type {keyof typeof MISCHMODUS} */ (e.blend)] ?? 'normal'}
      style:filter={filterVon(i)}
      style:transform={e.rot ? `rotate(${e.rot}deg)` : undefined}
    >
      {#if e.fuellung}
        <span class="absolute inset-0" style:background-color={e.fuellung}></span>
      {:else if e.quelle}
        <Bild bild={bildFuer(e.quelle)} eager />
      {:else if e.kind === 'bild'}
        {#if vorschau}
          {#if e.pixel}<img src={e.pixel} alt="" class="absolute inset-0 size-full" />{/if}
        {:else}
          <canvas bind:this={leinwaende[e.id]} width={dok.breite} height={dok.hoehe} class="absolute inset-0 size-full"></canvas>
        {/if}
      {:else if e.kind === 'form'}
        <svg viewBox="0 0 100 40" preserveAspectRatio="none" class="absolute inset-0 size-full" aria-hidden="true"><path d={PFEIL_PFAD} fill={e.farbe} /></svg>
      {:else if e.kind === 'text'}
        {@const s = schriftVon(e)}
        <span
          class="absolute inset-0 grid items-center leading-[1.2] whitespace-pre"
          style:font-family={s.familie}
          style:font-weight={s.gewicht}
          style:font-size="{(e.groesse / dok.breite) * 100 * ((e.sy ?? 100) / 100)}cqw"
          style:color={e.farbe}
          style:text-align={({ links: 'left', mitte: 'center', rechts: 'right' })[/** @type {'links'} */ (e.ausrichtung)] ?? 'left'}
          style:transform={(e.sx ?? 100) !== (e.sy ?? 100) ? `scaleX(${(e.sx ?? 100) / (e.sy ?? 100)})` : undefined}
          style:transform-origin="left center"
          style:padding-inline="{(e.groesse * 0.1 / dok.breite) * 100 * ((e.sy ?? 100) / 100)}cqw"
        >{e.text}</span>
      {/if}
    </div>
  {/each}
</div>
