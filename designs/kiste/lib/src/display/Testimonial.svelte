<script>
  // kiste/testimonial - Stimme (Abschnitt 4): Fläche (Papier weich, Rand, ruhender Schatten) mit dem Zitat in der
  // Titelschrift titel-3 400, darunter Nutzerbild, Name und Haushalt als Medienzeile. Ohne Seitenlinie, ohne
  // Anführungsbalken; das Zitatzeichen steht leise in Messing. Wurzel h-full, Fuß mt-auto (gleich hohe Stimmen).
  import Icon from '../foundations/Icon.svelte';
  import Avatar from './Avatar.svelte';
  import MediaObject from './MediaObject.svelte';
  import { PANEL } from './classes.js';

  /**
   * @type {{ quote: string, name: string, household?: string, tone?: 'messing' | 'moos' | 'ochsenblut' | 'tinte', class?: string }}
   */
  let { quote, name, household, tone = 'messing', class: className = '' } = $props();
</script>

<figure data-el="kiste/testimonial" class={[PANEL, 'm-0', className]}>
  <Icon name="quote-left" class="text-ki-icon-gross text-ki-messing" />
  <blockquote class="m-0 ki-titelschrift text-ki-titel-3 leading-[1.4]">{quote}</blockquote>
  <figcaption class="mt-auto border-t border-dashed border-ki-papier-linie pt-3">
    <MediaObject title={name} sub={household}>
      {#snippet media()}<Avatar {name} {tone} />{/snippet}
    </MediaObject>
  </figcaption>
</figure>
