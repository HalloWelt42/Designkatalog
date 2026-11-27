<script>
  // Kategorie-Filter als Pillen, die umbrechen (keine seitliche Rollerei). Genau eine Kategorie ist gewählt.
  import { ToggleButton } from '@designkatalog/mirage';

  /** @type {{ options: string[], value?: string, counts?: Record<string, number> }} */
  let { options, value = $bindable(options[0]), counts = {} } = $props();

  const icons = { Alle: 'border-all', Dokumentation: 'film', Reihe: 'layer-group', Spielfilm: 'clapperboard', Wissen: 'lightbulb', Kochen: 'utensils' };
</script>

<div data-el="mirage/video-category-chips" role="group" aria-label="Nach Kategorie filtern" class="flex flex-wrap gap-2">
  {#each options as option (option)}
    <ToggleButton shape="pill" icon={icons[option]} bind:pressed={() => value === option, () => (value = option)} class="min-h-11 sm:min-h-10">
      {option}{#if counts[option] !== undefined}<span class="text-xs tabular-nums opacity-50">{counts[option]}</span>{/if}
    </ToggleButton>
  {/each}
</div>
