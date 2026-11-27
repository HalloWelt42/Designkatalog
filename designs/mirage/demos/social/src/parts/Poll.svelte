<script>
  // Seitenteil mirage/social-poll - Umfrage im Beitrag: vor der Abstimmung Antworttasten, danach Balken mit Anteil,
  // die eigene Wahl mit Häkchen; darunter Stimmen und Laufzeit.
  import { Icon } from '@designkatalog/mirage';
  import { social } from '../lib/social.svelte.js';
  import { plural } from '../lib/format.js';
  import { pollEnds } from '../data.js';
  import { FOCUS } from '../lib/classes.js';

  /** @type {{ post: import('../lib/social.svelte.js').Post }} */
  let { post } = $props();

  const poll = $derived(/** @type {NonNullable<typeof post.poll>} */ (post.poll));
  const total = $derived(poll.options.reduce((sum, o) => sum + o.votes, 0));
  const voted = $derived(poll.vote !== null);
  const share = (votes) => Math.round((votes / total) * 100);
</script>

<div data-el="mirage/social-poll" class="mt-4" role="group" aria-label="Umfrage">
  <ul class="space-y-2">
    {#each poll.options as option, i (option.label)}
      <li>
        {#if voted}
          <div class="relative flex min-h-11 items-center overflow-hidden rounded-xl bg-white/60 px-4 dark:bg-slate-950/30">
            <span
              class={[
                'absolute inset-y-0 left-0 rounded-xl transition-[width] duration-500 ease-out motion-reduce:transition-none',
                poll.vote === i ? 'bg-violet-300/70 dark:bg-violet-500/40' : 'bg-zinc-200 dark:bg-cloud/70',
              ]}
              style:width="{share(option.votes)}%"
              aria-hidden="true"
            ></span>
            <span class="relative flex w-full items-center justify-between gap-3 text-sm">
              <span class={['flex items-center gap-2', poll.vote === i ? 'font-semibold text-gray-900 dark:text-white' : 'text-gray-700 dark:text-zinc-300']}>
                {option.label}
                {#if poll.vote === i}<Icon name="circle-check" class="text-violet-600 dark:text-violet-300" label="deine Wahl" />{/if}
              </span>
              <span class="font-medium text-gray-900 tabular-nums dark:text-white">{share(option.votes)} %</span>
            </span>
          </div>
        {:else}
          <button
            type="button"
            class={[
              'flex min-h-11 w-full items-center rounded-xl px-4 text-left text-sm font-medium text-gray-800 ring-1 ring-gray-300 transition duration-200 hover:bg-white/70 hover:ring-violet-400 dark:text-zinc-200 dark:ring-white/15 dark:hover:bg-cloud/50 dark:hover:ring-violet-400/70',
              FOCUS,
            ]}
            onclick={() => social.vote(post, i)}
          >
            {option.label}
          </button>
        {/if}
      </li>
    {/each}
  </ul>
  <p class="mt-2.5 text-xs text-gray-500 dark:text-zinc-500">{plural(total, 'Stimme', 'Stimmen')} · {voted ? 'Danke fürs Abstimmen' : pollEnds}</p>
</div>
