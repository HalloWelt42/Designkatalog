<script>
  // dateiregie/empty-state, dateiregie/welcome - Leerzustand (Vorgabe C8) und Willkommen (H2) aus einem Bauteil.
  // liste: großes Symbol 36 px, Titel 16 px in Haupttext, Satz 14 px Nebentext, oben und unten 40 px.
  // start: mitten in der Arbeitsfläche, höchstens 34rem breit, Symbol 48 px, Titel 20 px 700, Satz 16 px, darunter
  // der Primärknopf (action). tone färbt das Symbol: ordner (Vorgabe), leise (Warten mit fa-spinner, still),
  // fehler ("Die Regel lässt sich so nicht anwenden"), akzent.
  import Icon from '../foundations/Icon.svelte';
  import { EMPTY, EMPTY_TONES } from './classes.js';

  /**
   * @type {{ variant?: 'liste' | 'start', icon?: string, iconVariant?: 'solid' | 'regular',
   *   tone?: 'ordner' | 'leise' | 'fehler' | 'akzent', title: string, headingLevel?: 2 | 3 | 4, class?: string,
   *   action?: import('svelte').Snippet, children?: import('svelte').Snippet }}
   */
  let { variant = 'liste', icon, iconVariant, tone = 'ordner', title, headingLevel, class: className = '', action, children } = $props();

  const ids = { liste: 'dateiregie/empty-state', start: 'dateiregie/welcome' };
  const v = $derived(EMPTY[variant]);
  const glyph = $derived(icon ?? 'folder-open');
  // offener Ordner im Start als regular (Vorgabe H2); andere Symbole gibt es frei nur als solid
  const glyphVariant = $derived(iconVariant ?? (variant === 'start' && !icon ? 'regular' : 'solid'));
  const tag = $derived(variant === 'start' ? 'h1' : headingLevel ? `h${headingLevel}` : 'p');
</script>

<div data-el={ids[variant]} class={[v.root, className]}>
  <Icon name={glyph} variant={glyphVariant} class={[v.icon, EMPTY_TONES[tone]]} />
  <svelte:element this={tag} class={v.title}>{title}</svelte:element>
  {#if children}<p class="max-w-[60ch]">{@render children()}</p>{/if}
  {#if action}<div class="mt-1 flex flex-wrap justify-center gap-2">{@render action()}</div>{/if}
</div>
