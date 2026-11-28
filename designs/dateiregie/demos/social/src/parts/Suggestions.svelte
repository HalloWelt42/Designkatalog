<script>
  // dateiregie/social-suggestions - Vorschläge zum Folgen als Tafel: je Person Avatar, Name (führt zum Profil), Rolle
  // und Ort, rechts Folgen als Umschalter.
  import { Panel, MediaObject, Avatar, ToggleButton } from '@designkatalog/dateiregie';
  import { personById, initials } from '@designkatalog/demo-content';
  import { href } from '../lib/router.svelte.js';
  import { isFollowing, toggleFollow } from '../lib/social.svelte.js';
  import { suggestions } from '../data.js';

  /** @type {{ phone?: boolean, exclude?: string }} */
  let { phone = false, exclude = '' } = $props();

  const people = $derived(suggestions.filter((id) => id !== exclude).map((id) => personById(id)));
</script>

<div data-el="dateiregie/social-suggestions" class="min-w-0">
  <Panel title="Vorschläge zum Folgen" icon="user-plus">
    <ul class="m-0 grid list-none gap-3 p-0">
      {#each people as p (p.id)}
        <li>
          <MediaObject title={p.name} text="{p.role} · {p.city}">
            {#snippet media()}<a href={href('profil', p.id)} class="rounded-dr-r2 dr-fokus" aria-label="Profil von {p.name}"><Avatar initials={initials(p.name)} label={p.name} tone="neutral" /></a>{/snippet}
            {#snippet aside()}
              <ToggleButton pressed={isFollowing(p.id)} onchange={() => toggleFollow(p.id)} size={phone ? 'lg' : 'sm'} icon={isFollowing(p.id) ? 'user-check' : 'user-plus'} aria-label="{isFollowing(p.id) ? 'Folge ich' : 'Folgen'}: {p.name}">
                {isFollowing(p.id) ? 'Folge ich' : 'Folgen'}
              </ToggleButton>
            {/snippet}
          </MediaObject>
        </li>
      {/each}
    </ul>
  </Panel>
</div>
