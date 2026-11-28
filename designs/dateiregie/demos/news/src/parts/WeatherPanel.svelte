<script>
  // dateiregie/news-weather - Wetter: Temperatur groß in Chakra Petch mit Ort und Lage, Höchst- und Tiefstwert
  // als Kennzahlen, darunter drei Tage Vorschau im Raster in ganzen Teilen; Wind als Warnhinweis.
  import { Panel, Stat, Icon, Raster, Alert, STAT_ROW } from '@designkatalog/dateiregie';
  import { weather } from '../stories.js';
</script>

<Panel title="Wetter in {weather.city}" icon="cloud-sun-rain">
  <div data-el="dateiregie/news-weather" class="grid grid-cols-[minmax(0,1fr)] gap-3">
    <div class="flex flex-wrap items-center gap-x-4 gap-y-2">
      <span class="flex items-center gap-3">
        <Icon name="wind" class="text-[2rem] text-dr-info" />
        <span class="grid">
          <b class="dr-zahl text-[2rem] leading-none font-semibold">{weather.temp} °C</b>
          <span class="dr-klein">{weather.text}</span>
        </span>
      </span>
      <div class={STAT_ROW}>
        <Stat label="Höchstwert" value="{weather.high} °C" tone="warn" />
        <Stat label="Tiefstwert" value="{weather.low} °C" tone="akzent" />
      </div>
    </div>
    <Alert tone="warn" icon="triangle-exclamation">{weather.wind}, Warnstufe für die Inseln</Alert>
    <Raster teile={3}>
      {#each weather.forecast as day (day.day)}
        <div class="grid justify-items-center gap-1 rounded-dr-r2 bg-dr-bereich px-2 py-2 text-center">
          <span class="dr-etikett">{day.day}</span>
          <Icon name={day.icon} class="text-dr-titel text-dr-text-2" />
          <span class="dr-zahl text-dr-klein whitespace-nowrap">{day.high}° / <span class="text-dr-text-3">{day.low}°</span></span>
        </div>
      {/each}
    </Raster>
  </div>
</Panel>
