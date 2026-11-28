<script>
  // dateiregie/announcement - Ankündigungsband (Abschnitt 4, ergänzt): ein Hinweis (A10) in voller Breite über der
  // Kopfleiste, ohne Ecken, 36 px hoch, Linie unten. Töne wie der Hinweis (info, warn, gut, fehler); das Symbol trägt
  // die volle Farbe, der Grund ist weich. Rechts wahlweise ein Verweis mit Symbol (href, linkLabel) und Schließen als
  // stiller Quadratknopf (dismissible); geschlossen verschwindet das Band ganz (open bindbar).
  import Alert from '../feedback/Alert.svelte';
  import IconLink from '../actions/IconLink.svelte';

  /**
   * @type {{ tone?: 'info' | 'warn' | 'gut' | 'fehler', icon?: string, title?: string, href?: string, linkLabel?: string,
   *   dismissible?: boolean, open?: boolean, ondismiss?: () => void, class?: string, children: import('svelte').Snippet }}
   */
  let { tone = 'info', icon, title, href, linkLabel = 'Mehr dazu', dismissible = false, open = $bindable(true), ondismiss, class: className = '', children } = $props();

  function dismiss() {
    open = false;
    ondismiss?.();
  }
</script>

{#if open}
  <div data-el="dateiregie/announcement" role="region" aria-label="Ankündigung" class={['min-w-0 border-b border-dr-rand', className]}>
    <Alert {tone} {icon} {title} ondismiss={dismissible ? dismiss : undefined} dismissLabel="Ankündigung schließen" class="min-h-dr-h2 rounded-none! py-1!">
      {@render children()}
      {#snippet action()}{#if href}<IconLink {href} class="mr-1 text-dr-klein">{linkLabel}</IconLink>{/if}{/snippet}
    </Alert>
  </div>
{/if}
