<script>
  // dateiregie/gaming-week - Tafel "Spielzeit der Woche": Titelbild des Themas (Laderaum mit Kisten), daneben je Tag eine
  // Zeile mit Kürzel, Balken der Bibliothek (Anteil am stärksten Tag) und Dauer in Chakra Petch; heute im Akzent, darunter
  // die Summe. Ab 36rem Tafelbreite stehen Bild und Zeilen nebeneinander.
  import { AspectRatio, Panel, Progress } from '@designkatalog/dateiregie';
  import { Bild } from '@designkatalog/demo-kit';
  import { titelbild } from '@designkatalog/demo-content';
  import { formatMinutes, week } from '../data.js';

  /** @type {{ class?: string }} */
  let { class: className = '' } = $props();

  const image = titelbild('dateiregie', 'gaming');
  const max = Math.max(...week.minutes);
  const total = week.minutes.reduce((a, b) => a + b, 0);
  const today = week.minutes.length - 1;
</script>

{#snippet coverImage()}<Bild bild={image} />{/snippet}

<div data-el="dateiregie/gaming-week" class={['h-full min-w-0', className]}>
  <Panel title="Spielzeit der Woche" icon="calendar-week">
    <div class="grid items-center gap-4 @min-[36rem]/tafel:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <AspectRatio ratio="photo" label="Ohne Bild" cover={image ? coverImage : undefined} />
      <div class="grid gap-2">
        <ol class="m-0 grid list-none gap-1.5 p-0">
          {#each week.minutes as minutes, i (i)}
            <li class="grid grid-cols-[2rem_minmax(0,1fr)_4.5rem] items-center gap-2 text-dr-marke">
              <abbr title={week.days[i]} class={['no-underline', i === today ? 'font-semibold text-dr-akzent' : 'text-dr-text-2']}>{week.short[i]}</abbr>
              <Progress value={(minutes / max) * 100} label="{week.days[i]}: {formatMinutes(minutes)}" tone="akzent" />
              <span class="dr-zahl text-right whitespace-nowrap text-dr-text-2">{formatMinutes(minutes)}</span>
            </li>
          {/each}
        </ol>
        <p class="flex justify-between border-t border-dr-rand pt-2 text-dr-klein">
          <span class="text-dr-text-2">Zusammen</span><b class="dr-zahl font-semibold whitespace-nowrap">{formatMinutes(total)}</b>
        </p>
      </div>
    </div>
  </Panel>
</div>
