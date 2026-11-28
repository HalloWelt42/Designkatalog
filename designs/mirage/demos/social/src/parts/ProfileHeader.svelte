<script>
  // Seitenteil mirage/social-profile-header - Kopf eines Profils: Titelbild als Medienfläche, großer Avatar mit Ring in
  // Kartenfarbe, Name, Kennung, Rolle und Ort, Beschreibung, Zahlen und Knöpfe (Folgen und Nachricht, beim eigenen
  // Profil "Profil bearbeiten").
  import { Bild } from '@designkatalog/demo-kit';
  import { titelbild } from '@designkatalog/demo-content';
  import { Avatar, Button, Icon } from '@designkatalog/mirage';
  import { social } from '../lib/social.svelte.js';
  import { navigate } from '../lib/router.svelte.js';
  import { cover } from '../lib/theme.svelte.js';
  import { avatarTone } from '../data.js';
  import { count } from '../lib/format.js';
  import { CARD } from '../lib/classes.js';

  /**
   * @type {{
   *   profile: NonNullable<ReturnType<typeof social.profile>>,
   *   onedit?: () => void
   * }}
   */
  let { profile, onedit } = $props();

  const person = $derived(profile.person);
  const isMe = $derived(person.id === social.meId);
  const followed = $derived(social.following.has(person.id));
  const stats = $derived([
    { value: profile.posts, label: 'Beiträge' },
    { value: profile.followers, label: 'Follower' },
    { value: profile.following, label: 'Folgt' },
  ]);

  function message() {
    navigate('nachrichten', social.threadWith(person.id));
  }
</script>

<section data-el="mirage/social-profile-header" aria-label="Profil von {person.name}" class={[CARD, 'overflow-hidden']}>
  <div class="relative h-36 overflow-hidden sm:h-48" style:background={cover(`titel-${person.id}`)} aria-hidden="true">
    <Bild bild={titelbild('mirage', 'social')} eager class="absolute inset-0" />
    <div class="absolute inset-0 bg-gradient-to-t from-black/25 to-transparent dark:from-mirage/70"></div>
  </div>

  <div class="px-5 pb-6 sm:px-6">
    <div class="flex flex-wrap items-end justify-between gap-3">
      <Avatar name={person.name} tone={avatarTone[person.id]} size="lg" class="relative -mt-12 ring-4 ring-gray-100 sm:-mt-14 sm:size-28 sm:text-4xl dark:ring-mirage" />
      <div class="flex flex-wrap justify-end gap-2 pt-3">
        {#if isMe}
          <Button variant="secondary" shape="pill" size="sm" icon="pen" class="max-md:min-h-11" onclick={() => onedit?.()}>Profil bearbeiten</Button>
        {:else}
          <Button variant="outline" shape="pill" size="sm" icon="envelope" class="max-md:min-h-11" onclick={message}>Nachricht</Button>
          <Button
            variant={followed ? 'secondary' : 'contrast'}
            shape="pill"
            size="sm"
            icon={followed ? 'check' : 'user-plus'}
            aria-pressed={followed}
            class="max-md:min-h-11"
            onclick={() => social.toggleFollow(person.id)}
          >
            {followed ? 'Gefolgt' : 'Folgen'}
          </Button>
        {/if}
      </div>
    </div>

    <h1 class="mt-4 text-2xl font-bold text-gray-900 sm:text-3xl dark:text-white">{person.name}</h1>
    <p class="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-gray-500 dark:text-zinc-500">
      <span>@{person.handle}</span>
      <span class="inline-flex items-center gap-1.5"><Icon name="briefcase" class="text-xs" />{person.role}</span>
      <span class="inline-flex items-center gap-1.5"><Icon name="location-dot" class="text-xs" />{person.city}</span>
    </p>
    {#if profile.bio}
      <p class="mt-4 max-w-xl leading-relaxed text-pretty text-gray-600 dark:text-zinc-400">{profile.bio}</p>
    {/if}

    <dl class="mt-5 flex flex-wrap gap-x-6 gap-y-3 sm:gap-x-8">
      {#each stats as stat (stat.label)}
        <div class="flex flex-col-reverse">
          <dt class="text-sm text-gray-500 dark:text-zinc-500">{stat.label}</dt>
          <dd class="text-lg font-semibold text-gray-900 tabular-nums dark:text-white">{count(stat.value)}</dd>
        </div>
      {/each}
    </dl>
  </div>
</section>
