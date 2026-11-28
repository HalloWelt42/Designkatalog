<script>
  // strukturblick/social-poll - Umfrage: vor der Abstimmung je Antwort ein Knopf über die Breite, danach je Antwort
  // Name, Anteil in Mono und Balken; die eigene Wahl trägt einen Haken und steht im Akzent.
  import { Button, Meter, Icon } from '@designkatalog/strukturblick';

  /** @type {{ options: [string, number][], chosen?: number, size?: 'md' | 'lg', onvote: (index: number) => void }} */
  let { options, chosen, size = 'md', onvote } = $props();

  const total = $derived(options.reduce((s, [, n]) => s + n, 0) + (chosen === undefined ? 0 : 1));
  const share = (i) => Math.round(((options[i][1] + (chosen === i ? 1 : 0)) / total) * 100);
</script>

<div data-el="strukturblick/social-poll" class="flex flex-col gap-2">
  {#if chosen === undefined}
    {#each options as [label], i (label)}
      <Button block {size} onclick={() => onvote(i)}>{label}</Button>
    {/each}
  {:else}
    {#each options as [label], i (label)}
      <div class="flex flex-col gap-1">
        <div class="flex items-center gap-2 text-sb-klein">
          <span class={['min-w-0 flex-1', chosen === i && 'font-semibold text-sb-akzent']}>
            {#if chosen === i}<Icon name="check" /> {/if}{label}
          </span>
          <span class="font-sb-mono whitespace-nowrap">{share(i)} %</span>
        </div>
        <Meter value={share(i)} size="sm" tone={chosen === i ? 'accent' : 'muted'} label="{label}: {share(i)} Prozent" />
      </div>
    {/each}
    <p class="m-0 text-sb-marke text-sb-text-3">{total.toLocaleString('de-DE')} Stimmen, deine Wahl ist gezählt</p>
  {/if}
</div>
