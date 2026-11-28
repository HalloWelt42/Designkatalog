<script>
  // kiste/log-row - Protokollzeile (B29 .h-scanner-protokoll-zeile, Vorgänge, Leitstand): Symbol der Stufe (info
  // leise, gut Moos, warn Messing, gefahr Ochsenblut; das Wort der Stufe steht für Vorleser davor), der Text (500,
  // leise Zeilen 400 in der leisen Schrift: haben nichts gebucht) und rechts Zeit in Mono (time, datetime) und ein
  // Nebenwert (detail, etwa "+1" oder der Ort), beide nie umbrechend. Mindestens Griffhöhe, Linie unten, die letzte
  // ohne. Der Text bricht um statt gekürzt zu werden; ab 22rem Feldbreite stehen Zeit und Nebenwert rechts, schmaler
  // darunter. Steht in einem Log, von dem Ton (papier, nacht) und Linie kommen.
  import { getContext } from 'svelte';
  import Icon from '../foundations/Icon.svelte';
  import { VISUALLY_HIDDEN } from '../helpers/classes.js';
  import { LOG_ROW, LOG_ROW_LINE, LOG_TEXT, LOG_AFTER, LOG_TONES } from './classes.js';

  /**
   * @type {{ text: string, level?: 'info' | 'gut' | 'warn' | 'gefahr', icon?: string, levelLabel?: string, time?: string,
   *   datetime?: string, detail?: string, quiet?: boolean, class?: string }}
   */
  let { text, level = 'info', icon, levelLabel, time, datetime, detail, quiet = false, class: className = '' } = $props();

  const log = getContext('kiste-protokoll');
  const tone = $derived(LOG_TONES[log?.tone ?? 'papier']);
  const ICONS = { info: 'circle-info', gut: 'check', warn: 'triangle-exclamation', gefahr: 'circle-exclamation' };
  const WORDS = { info: 'Info', gut: 'Erledigt', warn: 'Warnung', gefahr: 'Gefahr' };
</script>

<li data-el="kiste/log-row" class={[LOG_ROW, tone.line, log?.dashed ? 'border-dashed' : LOG_ROW_LINE, className]}>
  <Icon name={icon ?? ICONS[level]} fixed class={tone.level[level]} />
  <span class="grid min-w-0 gap-0.5 @min-[22rem]:grid-cols-[minmax(0,1fr)_auto] @min-[22rem]:gap-3">
    <span class={[LOG_TEXT, quiet ? ['font-normal', tone.quiet] : ['font-medium', tone.text]]}>
      <span class={VISUALLY_HIDDEN}>{levelLabel ?? WORDS[level]}: </span>{text}
    </span>
    {#if time || detail}
      <span class={[LOG_AFTER, tone.quiet]}>
        {#if detail}<span>{detail}</span>{/if}
        {#if time}<time {datetime} class="ki-zahl font-ki-code">{time}</time>{/if}
      </span>
    {/if}
  </span>
</li>
