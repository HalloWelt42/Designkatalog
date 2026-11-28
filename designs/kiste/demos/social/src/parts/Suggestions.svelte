<script>
  // kiste/social-suggestions - Vorschläge zum Folgen als Fläche: je Person Avatar, Name (Verweis zum Profil), Rolle und
  // Ort, rechts Folgen als Umschalter (an als Tintenfläche "Folge ich").
  import { Panel, MediaObject, Avatar, ToggleButton, Link } from '@designkatalog/kiste';
  import { people } from '@designkatalog/demo-content';
  import { href } from '../lib/router.svelte.js';
  import { ME, isFollowing, toggleFollow } from '../lib/social.svelte.js';

  const candidates = people.filter((p) => ['p4', 'p5', 'p1'].includes(p.id) && p.id !== ME);
</script>

<Panel title="Vorschläge">
  <ul data-el="kiste/social-suggestions" class="grid gap-3">
    {#each candidates as person (person.id)}
      {@const on = isFollowing(person.id)}
      <li class="grid gap-2 border-b border-dashed border-ki-papier-linie pb-3 last:border-b-0 last:pb-0">
        <MediaObject title={person.name} sub="{person.role}, {person.city}">
          {#snippet media()}<Avatar name={person.name} />{/snippet}
        </MediaObject>
        <div class="flex flex-wrap items-center justify-between gap-2">
          <Link href={href('profil', person.id)} iconRight="chevron-right">Profil</Link>
          <ToggleButton size="sm" pressed={on} icon={on ? 'user-check' : 'user-plus'} onchange={() => toggleFollow(person.id)}>{on ? 'Folge ich' : 'Folgen'}</ToggleButton>
        </div>
      </li>
    {/each}
  </ul>
</Panel>
