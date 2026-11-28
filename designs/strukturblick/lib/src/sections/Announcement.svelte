<script>
  // strukturblick/announcement - Ankündigungsband (Abschnitt 4, ergänzt): Band über der Kopfleiste in Zeilenhöhe mit
  // Haarlinie unten. Gebaut aus dem Hinweisband der Gruppe feedback (Ton info: weicher Akzent, Symbol im Akzent,
  // Schrift klein); rechts ein Verweis aus actions und, wenn onclose gesetzt ist, das stille Schließen.
  // Töne info (Neuigkeit), highlight (Creme, Hinweis zur Fassung) und warn (Wartung). Sichtbarkeit steuert der Aufrufer.
  // Das Schließen ist auf Tippgeräten 44 px groß (vom Hinweisband).
  import Alert from '../feedback/Alert.svelte';
  import Link from '../actions/Link.svelte';

  /**
   * @type {{ tone?: 'info' | 'highlight' | 'warn', icon?: string, title?: string, href?: string, linkLabel?: string,
   *   onclose?: () => void, closeLabel?: string, class?: string, children: import('svelte').Snippet }}
   */
  let {
    tone = 'info',
    icon = 'bullhorn',
    title,
    href,
    linkLabel = 'Mehr erfahren',
    onclose,
    closeLabel = 'Ankündigung schließen',
    class: className = '',
    children,
  } = $props();
</script>

{#snippet link()}
  <Link {href} iconRight="arrow-right" tone={tone === 'warn' ? 'inherit' : 'accent'}>{linkLabel}</Link>
{/snippet}

<div data-el="strukturblick/announcement" role="region" aria-label="Ankündigung" class={['min-w-0', className]}>
  <Alert {tone} {icon} {title} {onclose} {closeLabel} actions={href ? link : undefined} class="min-h-(--sb-zeile) sb-linie-unten">
    {@render children()}
  </Alert>
</div>
