<script>
  // strukturblick/testimonial - Einzelne Stimme (Abschnitt 4, ergänzt): Karte mit dem Zitat in --titel ohne
  // Anführungszeichen-Grafik, unten der Avatar mit Initialen oder Symbol und die Rolle als Etikett, darunter optional eine
  // Nebenangabe. Keine echten Personen: nur Initialen und Rollen. Wurzel h-full, damit Stimmen einer Reihe gleich hoch sind.
  import Card from './Card.svelte';
  import Avatar from './Avatar.svelte';
  import Eyebrow from '../content/Eyebrow.svelte';

  /**
   * @type {{ quote: string, initials: string, role: string, note?: string, icon?: string, as?: string, class?: string }}
   */
  let { quote, initials, role, note, icon, as = 'article', class: className = '' } = $props();
</script>

{#snippet footer()}
  <div class="flex min-w-0 items-center gap-3 pt-1">
    <Avatar label={`${initials}, ${role}`} {initials} {icon} />
    <div class="flex min-w-0 flex-col">
      <Eyebrow as="span">{role}</Eyebrow>
      {#if note}<span class="text-sb-klein text-sb-text-3">{note}</span>{/if}
    </div>
  </div>
{/snippet}

<Card el="strukturblick/testimonial" {as} class={className} {footer}>
  <blockquote class="m-0 text-sb-titel leading-[1.4] text-sb-text-1">{quote}</blockquote>
</Card>
