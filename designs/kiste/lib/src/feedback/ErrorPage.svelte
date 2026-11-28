<script>
  // kiste/error-page - Fehlerseite (Abschnitt 4: "Fenster zu schmal", "Fehler beim Laden", Sitzung abgelaufen): wie
  // der Leerzustand, das Bild fa-triangle-exclamation in --ki-gefahr, darüber die Kennung des Fehlers in Mono
  // Großbuchstaben (404, 500), ein Titel, ein Satz mit Grund und Folge, genau eine Handlung (Snippet action), darunter
  // wahlweise eine leise Zeile (detail, etwa Zeitpunkt und Fassung). kind wählt Bild und Ton: gefahr (Fehler),
  // fehlt (nicht gefunden, fa-box-open leise), sitzung (fa-right-from-bracket in Messing), schmal (fa-display leise).
  import Icon from '../foundations/Icon.svelte';
  import { EMPTY_STATE } from './classes.js';

  /**
   * @type {{ kind?: 'gefahr' | 'fehlt' | 'sitzung' | 'schmal', code?: string, title: string, text: string, detail?: string,
   *   class?: string, action?: import('svelte').Snippet }}
   */
  let { kind = 'gefahr', code, title, text, detail, class: className = '', action } = $props();

  const looks = {
    gefahr: { icon: 'triangle-exclamation', tone: 'text-ki-gefahr' },
    fehlt: { icon: 'box-open', tone: 'text-ki-tinte-blass' },
    sitzung: { icon: 'right-from-bracket', tone: 'text-ki-messing-schrift' },
    schmal: { icon: 'display', tone: 'text-ki-tinte-blass' },
  };
</script>

<section data-el="kiste/error-page" aria-labelledby="fehler-titel-{code ?? kind}" class={['@container min-w-0', className]}>
  <div class={EMPTY_STATE}>
    <Icon name={looks[kind].icon} class={['text-ki-icon-riesig', looks[kind].tone]} />
    {#if code}<p class="ki-etikett tracking-[0.14em]">Fehler {code}</p>{/if}
    <h2 id="fehler-titel-{code ?? kind}" class="ki-titelschrift text-ki-titel-2 font-normal">{title}</h2>
    <p class="max-w-[34ch] text-ki-tinte-weich @min-[36rem]:max-w-[48ch]">{text}</p>
    {#if action}<div class="mt-1 flex flex-wrap justify-center gap-2">{@render action()}</div>{/if}
    {#if detail}<p class="font-ki-code text-ki-winzig text-ki-tinte-leise">{detail}</p>{/if}
  </div>
</section>
