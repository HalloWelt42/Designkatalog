<script>
  // Wetterkachel: Ort, Symbol, Temperatur groß, Lage, Höchst- und Tiefstwert, Wind, drei Tage Vorschau.
  // Umschalter zwischen Celsius und Fahrenheit.
  import { Icon, Segmented } from '@designkatalog/mirage';

  /**
   * @type {{ weather: { city: string, temp: number, text: string, high: number, low: number },
   *   extra: { wind: string, forecast: Array<{ day: string, icon: string, high: number, low: number }> } }}
   */
  let { weather, extra } = $props();

  let unit = $state('c');
  const t = (celsius) => `${unit === 'c' ? celsius : Math.round((celsius * 9) / 5 + 32)}°`;
</script>

<section
  data-el="mirage/news-weather"
  class="relative isolate overflow-hidden rounded-2xl bg-gradient-to-br from-sky-100 to-indigo-100 p-5 ring-1 ring-black/5 dark:from-sky-950/60 dark:to-slate-900 dark:ring-white/10"
  aria-labelledby="wetter-titel"
>
  <div class="pointer-events-none absolute -top-10 -right-10 -z-10 size-40 rounded-full bg-white/60 blur-3xl dark:bg-sky-400/15" aria-hidden="true"></div>
  <header class="flex flex-wrap items-center justify-between gap-3">
    <h2 id="wetter-titel" class="grow basis-0 text-lg font-semibold text-gray-900 dark:text-white">Wetter in {weather.city}</h2>
    <Segmented bind:value={unit} label="Einheit" options={[{ value: 'c', label: '°C' }, { value: 'f', label: '°F' }]} class="shrink-0 bg-white/60 dark:bg-slate-950/40 [&_button]:px-3 [&_button]:py-1.5" />
  </header>
  <div class="mt-4 flex items-center gap-4">
    <Icon name="wind" class="text-4xl text-sky-600 dark:text-sky-300" />
    <div>
      <p class="text-5xl leading-none font-semibold text-gray-900 tabular-nums dark:text-white">{t(weather.temp)}</p>
      <p class="mt-1 text-sm text-gray-600 capitalize dark:text-zinc-400">{weather.text}</p>
    </div>
    <dl class="ml-auto text-right text-sm text-gray-600 tabular-nums dark:text-zinc-400">
      <div><dt class="sr-only">Höchstwert</dt><dd><Icon name="arrow-up" class="text-[0.7rem] opacity-60" /> {t(weather.high)}</dd></div>
      <div><dt class="sr-only">Tiefstwert</dt><dd><Icon name="arrow-down" class="text-[0.7rem] opacity-60" /> {t(weather.low)}</dd></div>
    </dl>
  </div>
  <p class="mt-3 inline-flex items-center gap-2 rounded-full bg-white/60 px-3 py-1 text-xs font-medium text-sky-800 dark:bg-white/10 dark:text-sky-200">
    <Icon name="triangle-exclamation" class="text-[0.7rem]" />{extra.wind}
  </p>
  <ul class="mt-4 grid grid-cols-3 gap-2" aria-label="Vorschau">
    {#each extra.forecast as day (day.day)}
      <li class="rounded-xl bg-white/50 p-3 text-center dark:bg-slate-950/30">
        <p class="text-xs text-gray-600 dark:text-zinc-400">{day.day}</p>
        <Icon name={day.icon} class="mt-2 text-lg text-gray-700 dark:text-zinc-300" />
        <p class="mt-2 text-sm font-medium text-gray-900 tabular-nums dark:text-white">{t(day.high)} <span class="font-normal text-gray-500 dark:text-gray-400">{t(day.low)}</span></p>
      </li>
    {/each}
  </ul>
</section>
