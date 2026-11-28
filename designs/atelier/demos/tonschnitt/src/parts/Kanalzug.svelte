<script>
  // Kanalzug des Mischpults: Name (gewählte Spur in Schrift 600 auf --at-wahl), Stumm und Solo als kleine Umschalter,
  // Panorama als Zahlfeld, daneben Pegel (atelier/level-meter mit Spitzenhalter und Lampe der Übersteuerung) und
  // senkrechter Fader (-60 bis +6 dB, Doppelklick 0 dB), darunter der Wert des Faders in dB. Die Spitze steht immer als Zahl unter dem Pegel (Warnung über -6, Gefahr über 0 dB); Klick setzt
  // sie zurück. Die Summe hat statt Stumm und Solo nur den Fader und die Skala am Pegel.
  import { Button, LevelMeter, NumberField, Slider, ToggleButton, SELECTED } from '@designkatalog/atelier';
  import { dbText, faktorZuDb } from '../data.js';

  /**
   * @type {{
   *   name: string, fader: number, pan?: number, mute?: boolean, solo?: boolean, summe?: boolean, gewaehlt?: boolean,
   *   pegel?: { l: number, r: number }, spitze?: number,
   *   onfader: (db: number) => void, onpan?: (pan: number) => void, onmute?: (on: boolean) => void, onsolo?: (on: boolean) => void,
   *   onreset: () => void
   * }}
   */
  let { name, fader, pan = 0, mute = false, solo = false, summe = false, gewaehlt = false, pegel, spitze, onfader, onpan, onmute, onsolo, onreset } = $props();

  const spitzeTon = $derived((spitze ?? -Infinity) > 0 ? 'text-at-gefahr' : (spitze ?? -Infinity) > -6 ? 'text-at-warn' : 'text-at-text-2');
</script>

<div
  data-el="atelier/tonschnitt-kanalzug"
  role="group"
  aria-label="Kanal {name}"
  class={['grid flex-none content-start', summe ? 'w-[calc(4.5rem*var(--at-faktor))]' : 'w-[calc(3.25rem*var(--at-faktor))]', 'justify-items-center gap-at-l4 px-at-l2 py-at-l4', gewaehlt && 'bg-at-wahl']}
>
  <span class={['w-full truncate text-center', gewaehlt ? SELECTED : 'text-at-text-2']} title={name}>{name}</span>
  {#if summe}
    <span class="flex h-at-klein items-center text-at-einheit text-at-text-3">Ausgang</span>
    <span class="flex h-at-klein items-center text-at-einheit text-at-text-3">Stereo</span>
  {:else}
    <span class="flex gap-at-l2">
      <ToggleButton size="sm" pressed={mute} onchange={(v) => onmute?.(v)} aria-label="Stumm: {name}" title="Stumm (M)">M</ToggleButton>
      <ToggleButton size="sm" pressed={solo} onchange={(v) => onsolo?.(v)} aria-label="Solo: {name}" title="Solo (S)">S</ToggleButton>
    </span>
    <NumberField value={pan} label="Panorama {name}" showLabel={false} min={-100} max={100} step={5} vorgabe={0} width="b46" onchange={(v) => onpan?.(v)} />
  {/if}
  <span class="flex items-start gap-at-l4">
    <LevelMeter values={[faktorZuDb(pegel?.l ?? 0), faktorZuDb(pegel?.r ?? 0)]} label="Pegel {name}" size="sm" scale={summe} />
    <Slider value={fader} label="Lautstärke {name}" orientation="vertical" min={-60} max={6} step={0.5} vorgabe={0} unit="dB" onchange={onfader} />
  </span>
  <Button variant="quiet" size="sm" title="Spitze {name}: Klick setzt zurück" aria-label="Spitze {name}: {dbText(spitze ?? -Infinity)} dB, zurücksetzen" onclick={onreset}>
    <span class="font-at-zahl text-at-einheit {spitzeTon}">{dbText(spitze ?? -Infinity)}</span>
  </Button>
  <span class="inline-flex items-baseline gap-at-l2 font-at-zahl text-at-einheit whitespace-nowrap text-at-text" title="Fader {name}">{dbText(fader)}<span class="text-at-text-3">dB</span></span>
</div>
