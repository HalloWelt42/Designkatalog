<script>
  // kiste/entry-row - Zeile eines Eintrags (B10 .h-zeile, C13 .r-kompakt-zeile): Erscheinungsbild, Name einzeilig
  // gekürzt, darunter Code-Stempel und Menge leise, am Ende Zeichen (Haltbarkeit, Bestand) und Chevron. Eine Kennung,
  // zwei Fassungen: als Karte (Telefon, Tablet; groß 500, mindestens 68 hoch) oder kompakt in einer EntryList kompakt
  // (Rechner; 36 hoch, Erscheinungsbild 24, Unterzeile rechts). Zustände: normal, leer (Papier ohne Schatten, Name
  // leise, Bild 55 %), gewaehlt (Tintenfläche, Erscheinungsbild zeigt den Haken, 1.13), ziel (Messingfläche, Name
  // Messing 600, Symbol fa-arrow-right-to-bracket, 1.15). Mit href ein Verweis, mit onclick ein Knopf: Hover eine
  // Papierstufe tiefer, Fokus Messingfläche. actions setzt Symbolknöpfe ans Ende (etwa fa-ellipsis-vertical für die
  // Aktionen des langen Drückens); dann trägt ein gestreckter Verweis die Fläche.
  // Ergänzungen: subBelow setzt in der kompakten Fassung die Unterzeile unter den Namen (zwei Zeilen statt starker
  // Kürzung, Beiträge und Unterhaltungen in der Mittelspalte); stamp ist Datum oder Zeit in Mono (leise, nie
  // umbrechend; datetime für das time-Element), kompakt mit subBelow rechts neben dem Namen, sonst am Ende der Unterzeile. avatar setzt
  // statt des Erscheinungsbilds das Nutzerbild (Avatar, Bild über das Snippet image), count die Zahl ungelesen als Marke
  // am Ende (Counter tone marke, auf Tinte umgekehrt; countLabel für Vorleser, Vorgabe "neu"). Mit href und onclick
  // folgt der Verweis und meldet den Druck (Schublade schließen); current setzt aria-current="page" am Verweis.
  import { getContext } from 'svelte';
  import Icon from '../foundations/Icon.svelte';
  import Appearance from './Appearance.svelte';
  import CodeStamp from './CodeStamp.svelte';
  import Amount from './Amount.svelte';
  import Badge from './Badge.svelte';
  import Avatar from './Avatar.svelte';
  import Counter from './Counter.svelte';
  import { STRETCHED_LINK } from '../helpers/classes.js';
  import { ROW_CARD, ROW_COMPACT, ROW_STATES, ROW_LINK, ROW_HOVER, ROW_FOCUS, ROW_NAME, ROW_SUB, ROW_END, ROW_STAMP, ROW_NAME_TWO_LINES } from './classes.js';

  /**
   * @type {{ name: string, code?: string, amount?: { value: number | string, unit: string }[], sub?: string,
   *   icon?: string, tone?: 'keiner' | 'messing' | 'moos' | 'ochsenblut' | 'tinte',
   *   mark?: { tone: 'gut' | 'warn' | 'gefahr' | 'neutral', label: string, icon?: string },
   *   state?: 'normal' | 'leer' | 'gewaehlt' | 'ziel', href?: string, onclick?: (event: MouseEvent) => void,
   *   chevron?: boolean, subBelow?: boolean, stamp?: string, datetime?: string,
   *   avatar?: { name: string, initial?: string, tone?: 'messing' | 'moos' | 'ochsenblut' | 'tinte' | 'papier', status?: 'verbunden' | 'last' | 'getrennt' },
   *   count?: number, countLabel?: string, current?: boolean,
   *   class?: string, image?: import('svelte').Snippet, actions?: import('svelte').Snippet }}
   */
  let {
    name,
    code,
    amount,
    sub,
    icon = 'box',
    tone = 'keiner',
    mark,
    state = 'normal',
    href,
    onclick,
    chevron,
    subBelow = false,
    stamp,
    datetime,
    avatar,
    count,
    countLabel = 'neu',
    current = false,
    class: className = '',
    image,
    actions,
  } = $props();

  const list = getContext('kiste-eintragsliste');
  const look = $derived(list?.variant === 'kompakt' ? 'compact' : 'card');
  const live = $derived(!!(href || onclick));
  const showChevron = $derived(chevron ?? live);
  const onInk = $derived(state === 'gewaehlt');
  const root = $derived(actions ? 'div' : href ? 'a' : onclick ? 'button' : 'div');
  const rootClasses = $derived([
    look === 'compact' ? ROW_COMPACT : ROW_CARD,
    ROW_STATES[look][state],
    live && !actions && [ROW_LINK, ROW_HOVER[state], ROW_FOCUS[state]],
    actions && live && ['relative', onInk ? 'has-[.ki-strecke:focus-visible]:bg-ki-tinte-weich' : 'has-[.ki-strecke:focus-visible]:bg-ki-messing has-[.ki-strecke:focus-visible]:text-ki-auf-messing', ROW_HOVER[state]],
    className,
  ]);
  const quiet = $derived(onInk ? 'text-ki-auf-tinte' : 'text-ki-tinte-leise');
  /** Unterzeile unter dem Namen: immer in der Karte, kompakt mit subBelow */
  const below = $derived(look === 'card' || subBelow);
  /** Zeitstempel neben dem Namen nur kompakt mit Unterzeile darunter; sonst am Ende der Unterzeile (Karte: der Name
   * behält die ganze Breite) */
  const stampBeside = $derived(look === 'compact' && subBelow);
  const nameLook = $derived(look === 'compact' && subBelow ? ROW_NAME_TWO_LINES : ROW_NAME[look]);
  const nameTone = $derived(state === 'leer' ? 'text-ki-tinte-leise' : state === 'ziel' ? 'font-semibold text-ki-messing-schrift' : '');
</script>

{#snippet nameEl()}
  {#if actions && href}
    <a {href} class={[nameLook, nameTone, STRETCHED_LINK, 'ki-strecke focus-visible:bg-transparent focus-visible:text-inherit']}>{name}</a>
  {:else if actions && onclick}
    <button type="button" {onclick} class={[nameLook, nameTone, STRETCHED_LINK, 'ki-strecke cursor-pointer text-start']}>{name}</button>
  {:else}
    <span class={[nameLook, nameTone]}>{name}</span>
  {/if}
{/snippet}

{#snippet stampEl()}
  <time {datetime} class={[ROW_STAMP, quiet]}>{stamp}</time>
{/snippet}

{#snippet body()}
  {#if avatar}
    <Avatar name={avatar.name} initial={avatar.initial} tone={avatar.tone} status={avatar.status} size={look === 'compact' ? 'sm' : 'lg'} {image} />
  {:else}
    <Appearance {icon} {tone} {image} dim={state === 'leer'} selected={state === 'gewaehlt'} {onInk} size={look === 'compact' ? 'kompakt' : 'auto'} />
  {/if}
  <span class={['grid min-w-0', below ? (look === 'card' ? 'gap-1' : 'gap-0.5 py-1') : 'grid-cols-[minmax(0,1fr)_auto] items-center gap-3']}>
    {#if stamp && stampBeside}
      <span class="grid min-w-0 grid-cols-[minmax(0,1fr)_auto] items-baseline gap-3">{@render nameEl()}{@render stampEl()}</span>
    {:else}
      {@render nameEl()}
    {/if}
    {#if code || amount || sub || (stamp && !stampBeside)}
      <span class={[ROW_SUB, quiet]}>
        {#if code}<CodeStamp {code} />{/if}
        {#if amount}<Amount parts={amount} empty={state === 'leer' && !amount.length} class={['min-w-0 truncate', onInk && '[&_b]:text-ki-auf-tinte']} />{/if}
        {#if sub}<span class="min-w-0 truncate">{sub}</span>{/if}
        {#if stamp && !stampBeside}{@render stampEl()}{/if}
      </span>
    {/if}
  </span>
  <span class={[ROW_END, onInk ? 'text-ki-auf-tinte' : state === 'ziel' ? 'text-ki-messing-schrift' : 'text-ki-tinte-blass']}>
    {#if state === 'ziel'}<Icon name="arrow-right-to-bracket" label="Ziel" />{/if}
    {#if count}<Counter value={count > 99 ? '99+' : count} tone={onInk ? 'marke-auf-tinte' : 'marke'} label={countLabel} />{/if}
    {#if mark}<Badge round tone={mark.tone} label={mark.label} icon={mark.icon} />{/if}
    {#if actions}<span class="relative z-10 inline-flex items-center gap-1">{@render actions()}</span>{/if}
    {#if showChevron}<Icon name="chevron-right" />{/if}
  </span>
{/snippet}

{#snippet row()}
  {#if root === 'a'}
    <a data-el="kiste/entry-row" {href} {onclick} aria-current={current ? 'page' : undefined} class={rootClasses}>{@render body()}</a>
  {:else if root === 'button'}
    <button type="button" data-el="kiste/entry-row" aria-pressed={state === 'gewaehlt' ? 'true' : undefined} {onclick} class={[rootClasses, 'cursor-pointer']}>{@render body()}</button>
  {:else}
    <div data-el="kiste/entry-row" class={rootClasses}>{@render body()}</div>
  {/if}
{/snippet}

{#if list}<li class="min-w-0">{@render row()}</li>{:else}{@render row()}{/if}
