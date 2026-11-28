<script>
  // kiste/score - Bewertungsmarke für Lebensmittel (A4), immer in Work Sans mit den amtlichen Ampelfarben, in beiden
  // Themen gleich. system naehrwert: fünf Felder A bis E (1,7em), das zutreffende 2,2em groß, 800 und farbig, die übrigen
  // auf --ki-score-ruhe. system verarbeitung: ein Feld 2,2em mit der Zahl 1 bis 4, daneben das Wort 600. Größe aus der
  // Umgebung (em). Beschriftung neutral ("Nährwert-Stufe B", Abschnitt 7, Frage 12).
  /**
   * @type {{ system?: 'naehrwert' | 'verarbeitung', stufe: string | number, word?: string, label?: string, class?: string }}
   */
  let { system = 'naehrwert', stufe, word = 'Gruppe', label, class: className = '' } = $props();

  const STUFEN = ['a', 'b', 'c', 'd', 'e'];
  const ACTIVE = {
    a: 'size-[2.2em] text-[1.15em] font-extrabold bg-ki-nutri-a text-ki-auf-score-dunkel',
    b: 'size-[2.2em] text-[1.15em] font-extrabold bg-ki-nutri-b text-ki-auf-score-hell',
    c: 'size-[2.2em] text-[1.15em] font-extrabold bg-ki-nutri-c text-ki-auf-score-hell',
    d: 'size-[2.2em] text-[1.15em] font-extrabold bg-ki-nutri-d text-ki-auf-score-hell',
    e: 'size-[2.2em] text-[1.15em] font-extrabold bg-ki-nutri-e text-ki-auf-score-hell',
  };
  const NOVA = {
    1: 'bg-ki-nova-1 text-ki-auf-score-hell',
    2: 'bg-ki-nova-2 text-ki-auf-score-hell',
    3: 'bg-ki-nova-3 text-ki-auf-score-hell',
    4: 'bg-ki-nova-4 text-ki-auf-score-hell',
  };
  const key = $derived(String(stufe).toLowerCase());
  const text = $derived(label ?? (system === 'naehrwert' ? `Nährwert-Stufe ${key.toUpperCase()}` : `Verarbeitungsgruppe ${key}`));
</script>

{#if system === 'naehrwert'}
  <span data-el="kiste/score" role="img" aria-label={text} title={text} class={['inline-flex flex-none items-center gap-[0.1em] font-ki-text text-[0.8em] leading-none font-bold whitespace-nowrap', className]}>
    {#each STUFEN as s (s)}
      <span class={['inline-grid place-items-center rounded-ki-2', s === key ? ACTIVE[s] : 'size-[1.7em] bg-ki-score-ruhe font-semibold text-ki-tinte-leise']}>{s.toUpperCase()}</span>
    {/each}
  </span>
{:else}
  <span data-el="kiste/score" role="img" aria-label={text} title={text} class={['inline-flex flex-none items-center gap-[0.4em] font-ki-text text-[0.8em] leading-none font-semibold whitespace-nowrap text-ki-tinte-weich', className]}>
    <b class={['inline-grid size-[2.2em] place-items-center rounded-ki-2 text-[1.15em] font-extrabold', NOVA[key]]}>{key}</b>{word}
  </span>
{/if}
