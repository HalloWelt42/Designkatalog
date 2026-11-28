<script>
  // dateiregie/phone-header - Kopf am Telefon (Vorgabe 5.3): 52 px, --dr-leiste, Linie unten, klebt oben.
  // Links wahlweise Zurück (onback oder backHref, fa-arrow-left), Zeichen 32 px und Name, rechts der Zustand nur als
  // Leuchte in einem Quadratknopf und ein Quadratknopf "Mehr" (fa-ellipsis), der die Tafel "Mehr" öffnet (onmore,
  // aria-expanded über moreOpen). Alle Knöpfe des Kopfs sind fest 44 x 44 px (5.2), auch ohne groben Zeiger.
  import Icon from '../foundations/Icon.svelte';
  import Button from '../actions/Button.svelte';
  import IconButton from '../actions/IconButton.svelte';
  import StatusLight from '../display/StatusLight.svelte';
  import { PHONE_HEADER } from './classes.js';

  /**
   * @type {{
   *   name: string, status?: { tone: 'gut' | 'warn' | 'fehler' | 'info' | 'aus', label: string, disabled?: boolean },
   *   onstatus?: () => void, onmore?: () => void, moreOpen?: boolean, moreLabel?: string,
   *   onback?: () => void, backHref?: string, backLabel?: string,
   *   mark?: import('svelte').Snippet, class?: string
   * }}
   */
  let {
    name,
    status,
    onstatus,
    onmore,
    moreOpen = false,
    moreLabel = 'Mehr',
    onback,
    backHref,
    backLabel = 'Zurück',
    mark,
    class: className = '',
  } = $props();
</script>

<header data-el="dateiregie/phone-header" class={[PHONE_HEADER, className]}>
  {#if onback || backHref}
    <IconButton label={backLabel} icon="arrow-left" variant="quiet" size="lg" href={backHref} onclick={onback} class="-ml-1.5" />
  {/if}
  <div class="mr-auto flex min-w-0 items-center gap-2 text-dr-gross font-bold">
    {#if mark}{@render mark()}{:else}
      <span class="grid size-8 flex-none place-items-center rounded-dr-r2 bg-dr-akzent text-dr-auf-akzent" aria-hidden="true"><Icon name="folder-open" /></span>
    {/if}
    <span class="min-w-0 py-1 leading-tight hyphens-auto dr-umbruch">{name}</span>
  </div>
  {#if status}
    <Button square size="lg" variant="quiet" aria-label={status.label} title={status.label} disabled={status.disabled} onclick={onstatus}>
      <StatusLight tone={status.tone} />
    </Button>
  {/if}
  <IconButton label={moreLabel} icon="ellipsis" variant="quiet" size="lg" aria-expanded={moreOpen} aria-haspopup="dialog" onclick={onmore} />
</header>
