<script>
  // dateiregie/testimonial - Stimme (Abschnitt 4, ergänzt): Tafel mit dem Satz in Grundschrift, darunter Avatar links,
  // Name als Etikett und Rolle als Nebentext. Keine Anführungszeichengrafik, keine echten Personen in Beispielen.
  // Fuß unten (mt-auto), damit Stimmen einer Reihe gleich hoch sind.
  import Avatar from './Avatar.svelte';
  import { PANEL } from './classes.js';

  /**
   * @type {{ quote: string, name: string, role?: string, initials?: string, icon?: string,
   *   tone?: 'akzent' | 'neutral' | 'ordner' | 'info', class?: string }}
   */
  let { quote, name, role, initials, icon, tone = 'akzent', class: className = '' } = $props();
</script>

<figure data-el="dateiregie/testimonial" class={[PANEL.normal, 'm-0 flex h-full min-w-0 flex-col gap-3 px-4 py-3', className]}>
  <blockquote class="m-0 text-dr-gross text-dr-text">{quote}</blockquote>
  <figcaption class="mt-auto flex items-center gap-3">
    <Avatar label={name} initials={initials ?? name} {icon} {tone} />
    <span class="grid min-w-0 gap-px"><span class="dr-etikett dr-umbruch">{name}</span>{#if role}<span class="text-dr-marke text-dr-text-3">{role}</span>{/if}</span>
  </figcaption>
</figure>
