<script>
  // Seitenteil mirage/social-person-row - Person in Listen (Vorschläge, Suche): Avatar, Name, Kennung und Rolle,
  // rechts wahlweise die Folgen-Taste (gedrückt = gefolgt).
  import { Avatar, ToggleButton } from '@designkatalog/mirage';
  import { social } from '../lib/social.svelte.js';
  import { href } from '../lib/router.svelte.js';
  import { avatarTone } from '../data.js';
  import { FOCUS } from '../lib/classes.js';

  /** @type {{ person: { id: string, name: string, handle: string, role: string, city: string }, follow?: boolean, detail?: 'role' | 'city' }} */
  let { person, follow = true, detail = 'role' } = $props();

  const followed = $derived(social.following.has(person.id));
  const isMe = $derived(person.id === social.meId);
</script>

<div data-el="mirage/social-person-row" class="flex items-center gap-3">
  <a href={href('profil', person.id)} class={['flex min-w-0 flex-1 items-center gap-3 rounded-xl', FOCUS]}>
    <Avatar name={person.name} tone={avatarTone[person.id]} />
    <span class="min-w-0">
      <span class="block truncate text-sm font-semibold text-gray-900 hover:underline dark:text-white">{person.name}</span>
      <span class="block truncate text-xs text-gray-500 dark:text-zinc-500">@{person.handle} · {detail === 'city' ? person.city : person.role}</span>
    </span>
  </a>
  {#if follow && !isMe}
    <ToggleButton
      size="sm"
      shape="pill"
      pressed={followed}
      icon="user-plus"
      iconPressed="check"
      onchange={() => social.toggleFollow(person.id)}
      class="shrink-0 max-md:min-h-11"
    >
      {followed ? 'Gefolgt' : 'Folgen'}<span class="sr-only">: {person.name}</span>
    </ToggleButton>
  {/if}
</div>
