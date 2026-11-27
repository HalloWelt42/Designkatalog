<script>
  // Seitenteil mirage/social-profile-mini - Profil-Kurzkarte unten in der Seitenleiste: ab xl Karte mit Avatar, Name,
  // Kennung und Zahlen, in der schmalen Symbolleiste nur der Avatar. Führt zum eigenen Profil.
  import { Avatar } from '@designkatalog/mirage';
  import { social } from '../lib/social.svelte.js';
  import { href, route } from '../lib/router.svelte.js';
  import { avatarTone } from '../data.js';
  import { count } from '../lib/format.js';
  import { FOCUS } from '../lib/classes.js';

  const me = $derived(social.me);
  const profile = $derived(social.profile(social.meId));
  const active = $derived(route.view === 'profil' && (route.id ?? social.meId) === social.meId);
</script>

<a
  href={href('profil', me.id)}
  data-el="mirage/social-profile-mini"
  aria-label="Dein Profil: {me.name}"
  class={[
    'group block rounded-2xl transition duration-200 xl:p-3.5 xl:ring-1 xl:ring-transparent',
    active ? 'xl:bg-violet-100 xl:dark:bg-violet-950/50' : 'xl:bg-gray-100 xl:hover:bg-gray-200/70 xl:dark:bg-mirage xl:dark:hover:bg-haiti xl:dark:hover:ring-cloud',
    FOCUS,
  ]}
>
  <span class="flex items-center justify-center gap-3 xl:justify-start">
    <Avatar name={me.name} tone={avatarTone[me.id]} class={['ring-2 ring-offset-2 ring-offset-white dark:ring-offset-night', active ? 'ring-violet-400' : 'ring-transparent']} />
    <span class="hidden min-w-0 xl:block">
      <span class="block truncate text-sm font-semibold text-gray-900 dark:text-white">{me.name}</span>
      <span class="block truncate text-xs text-gray-500 dark:text-zinc-500">@{me.handle}</span>
    </span>
  </span>
  <span class="mt-3 hidden grid-cols-3 gap-2 border-t border-black/10 pt-3 text-center xl:grid dark:border-white/10">
    <span><span class="block text-sm font-semibold text-gray-900 tabular-nums dark:text-white">{count(profile.posts)}</span><span class="block text-[11px] text-gray-500 dark:text-zinc-500">Beiträge</span></span>
    <span><span class="block text-sm font-semibold text-gray-900 tabular-nums dark:text-white">{count(profile.followers)}</span><span class="block text-[11px] text-gray-500 dark:text-zinc-500">Follower</span></span>
    <span><span class="block text-sm font-semibold text-gray-900 tabular-nums dark:text-white">{count(profile.following)}</span><span class="block text-[11px] text-gray-500 dark:text-zinc-500">Folgt</span></span>
  </span>
</a>
