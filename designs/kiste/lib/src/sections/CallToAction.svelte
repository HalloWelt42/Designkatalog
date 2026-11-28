<script>
  // kiste/cta - Handlungsaufruf (Abschnitt 4: .r-flaeche mit Satz links und Hauptknopf rechts): eine Aktionsleiste über
  // die volle Breite auf Papier weich mit 1 px Papierlinie und ruhendem Schatten. Links Titel (Titelschrift Stufe 3)
  // und ein Satz mit Folge, rechts die Knöpfe (Snippet actions, der Hauptknopf zuletzt). Ab 40rem Feldbreite eine
  // Zeile, schmaler stehen die Knöpfe darunter in voller Breite (Containerabfrage). note nennt einen Sperrgrund oder
  // Hinweis unter den Knöpfen in leiser Schrift.
  import Heading from '../content/Heading.svelte';
  import Icon from '../foundations/Icon.svelte';

  /** @type {{ title: string, text?: string, note?: string, noteIcon?: string, class?: string, actions?: import('svelte').Snippet }} */
  let { title, text, note, noteIcon = 'lock', class: className = '', actions } = $props();
</script>

<section data-el="kiste/cta" aria-label={title} class={['@container w-full min-w-0', className]}>
  <div class="grid min-w-0 gap-4 rounded-ki-2 border border-ki-papier-linie bg-ki-papier-weich p-5 shadow-ki-hub @min-[40rem]:grid-cols-[minmax(0,1fr)_auto] @min-[40rem]:items-center @min-[40rem]:gap-8 @min-[40rem]:px-6">
    <div class="grid min-w-0 gap-1">
      <Heading level={2} look={3}>{title}</Heading>
      {#if text}<p class="m-0 text-ki-klein text-ki-tinte-weich">{text}</p>{/if}
    </div>
    {#if actions || note}
      <div class="grid min-w-0 gap-2 @min-[40rem]:justify-items-end">
        {#if actions}<div class="grid gap-2 @min-[28rem]:flex @min-[28rem]:flex-wrap @min-[28rem]:items-center @min-[40rem]:justify-end">{@render actions()}</div>{/if}
        {#if note}<p class="m-0 flex items-center gap-1.5 text-ki-klein text-ki-tinte-leise"><Icon name={noteIcon} />{note}</p>{/if}
      </div>
    {/if}
  </div>
</section>
