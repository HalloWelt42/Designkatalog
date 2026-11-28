<script>
  // Besatzung des Leitstands: Avatar, Name, Aufgabe und Pult, im Dienst (Lebend-Punkt) oder in Pause.
  // Das Raster passt sich der Breite des eigenen Kastens an (Containerabfrage), nicht dem Fenster.
  import { Avatar, LiveDot } from '@designkatalog/mirage';
  import { crew, toneFor } from '../data.js';

  /** @type {{ id?: string, class?: string }} */
  let { id = 'besatzung', class: className = '' } = $props();

  const onDuty = crew.filter((c) => c.onDuty).length;
  const uid = $props.id();
</script>

<section
  data-el="mirage/mission-crew"
  {id}
  aria-labelledby="{uid}-title"
  class={['@container scroll-mt-24 rounded-2xl bg-gray-100 p-5 ring-1 ring-black/5 dark:bg-mirage dark:ring-white/10', className]}
>
  <div class="flex items-center justify-between gap-3">
    <h2 id="{uid}-title" class="font-semibold text-gray-900 dark:text-white">Besatzung</h2>
    <span class="text-xs text-gray-500 tabular-nums dark:text-gray-400">{onDuty} von {crew.length} im Dienst</span>
  </div>
  <ul class="mt-4 grid grid-cols-1 gap-2 @md:grid-cols-2 @3xl:grid-cols-3">
    {#each crew as member (member.id)}
      <li class={['flex items-center gap-3 rounded-xl bg-white/60 p-2.5 dark:bg-slate-950/40', !member.onDuty && 'opacity-60']}>
        <Avatar name={member.person.name} size="sm" tone={toneFor(member.id)} />
        <div class="min-w-0 grow">
          <p class="truncate text-sm font-medium text-gray-900 dark:text-white">{member.person.name}</p>
          <p class="truncate text-xs text-gray-500 dark:text-gray-400">{member.role} · {member.desk}</p>
        </div>
        {#if member.onDuty}
          <span class="flex items-center gap-1.5 text-xs text-emerald-700 dark:text-emerald-400"><LiveDot /> <span class="hidden @[18rem]:inline">Im Dienst</span></span>
        {:else}
          <span class="text-xs text-gray-500 dark:text-gray-400">Pause</span>
        {/if}
      </li>
    {/each}
  </ul>
</section>
