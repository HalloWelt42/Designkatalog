<script>
  // Wetter: heute als Kennzahl mit Ort, Lage und Wind, darunter drei Tage Vorschau mit Symbol und Höchst- und
  // Tiefstwerten in Mono; bei wenig Platz brechen die Werte zwischen den Zahlen um.
  import { Card, StatTile, Icon, Badge } from '@designkatalog/strukturblick';
  import { weather } from '../stories.js';
</script>

<div data-el="strukturblick/news-weather" class="min-w-0">
  <Card title="Wetter in {weather.city}" icon="cloud-sun-rain">
    <div class="flex flex-wrap items-center gap-3">
      <StatTile value={weather.temp} unit="°C" label={weather.text} />
      <div class="flex min-w-0 flex-col items-start gap-1 text-sb-klein">
        <span class="font-sb-mono whitespace-nowrap"><span class="sb-nur-vorleser">Höchstwert </span>↑ {weather.high}° <span class="sb-nur-vorleser">Tiefstwert </span>↓ {weather.low}°</span>
        <Badge tone="warn" icon="wind">{weather.wind}</Badge>
      </div>
    </div>
    <ul class="m-0 mt-3 grid list-none grid-cols-3 gap-2 p-0">
      {#each weather.forecast as day (day.day)}
        <li class="flex min-w-0 flex-col items-center gap-1 bg-sb-mulde px-1 py-2 text-sb-klein sb-mulde">
          <span class="max-w-full truncate text-sb-text-2">{day.day.slice(0, 2)}</span>
          <Icon name={day.icon} class="text-sb-titel text-sb-akzent" label={day.day} />
          <span class="flex flex-wrap justify-center gap-x-1 font-sb-mono">
            <span class="whitespace-nowrap">{day.high}°</span><span class="whitespace-nowrap text-sb-text-3">{day.low}°</span>
          </span>
        </li>
      {/each}
    </ul>
  </Card>
</div>
