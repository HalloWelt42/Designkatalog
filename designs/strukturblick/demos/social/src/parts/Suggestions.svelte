<script>
  // strukturblick/social-suggestions - Vorschläge zum Folgen: je Person Avatar, Name, Rolle und ein Umschaltknopf.
  import { Avatar, ToggleButton } from '@designkatalog/strukturblick';
  import { personById } from '@designkatalog/demo-content';
  import { net, toggleFollow } from '../lib/social.svelte.js';
  import { href } from '../lib/router.svelte.js';
  import { suggestions } from '../data.js';
</script>

<ul data-el="strukturblick/social-suggestions" class="m-0 flex list-none flex-col gap-2 p-0">
  {#each suggestions as id (id)}
    {@const p = personById(id)}
    {@const on = net.following.includes(id)}
    <li class="flex items-center gap-2">
      <Avatar label={p.name} size="sm" />
      <a href={href('profil', id)} class="flex min-w-0 flex-1 flex-col text-sb-text-1 no-underline sb-fokus">
        <span class="truncate text-sb-klein font-semibold">{p.name}</span>
        <span class="truncate text-sb-marke text-sb-text-3">{p.role}, {p.city}</span>
      </a>
      <ToggleButton size="sm" pressed={on} onchange={() => toggleFollow(id)} aria-label="{p.name} folgen">{on ? 'Folge ich' : 'Folgen'}</ToggleButton>
    </li>
  {/each}
</ul>
