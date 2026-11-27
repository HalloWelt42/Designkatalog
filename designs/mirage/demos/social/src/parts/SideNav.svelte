<script>
  // Seitenteil mirage/social-side-nav - Hauptnavigation links. Ab xl volle Leiste mit Beschriftung, Zählern,
  // Schreib-Knopf und Profil-Kurzkarte; von md bis xl schmale Symbolleiste (Beschriftung bleibt für Vorleser).
  import { Icon, Button, IconButton } from '@designkatalog/mirage';
  import Brand from './Brand.svelte';
  import ProfileMini from './ProfileMini.svelte';
  import CountBadge from './CountBadge.svelte';
  import { navItems, startCompose } from '../lib/nav.svelte.js';
  import { FOCUS, NAV_ACTIVE, NAV_IDLE } from '../lib/classes.js';

  const items = $derived(navItems());
</script>

<nav data-el="mirage/social-side-nav" aria-label="Hauptnavigation" class="sticky top-0 flex h-dvh flex-col items-center gap-7 py-6 xl:items-stretch">
  <Brand compact class="xl:ml-2" />

  <ul class="flex flex-col gap-1.5">
    {#each items as item (item.view)}
      <li>
        <a
          href={item.href}
          aria-current={item.active ? 'page' : undefined}
          title={item.label}
          class={[
            'relative flex size-12 items-center justify-center rounded-xl transition duration-200 xl:h-12 xl:w-full xl:justify-start xl:gap-4 xl:px-4',
            item.active ? NAV_ACTIVE : NAV_IDLE,
            FOCUS,
          ]}
        >
          <Icon name={item.icon} fixed class="text-lg" />
          <span class="sr-only xl:not-sr-only xl:text-base">{item.label}</span>
          {#if item.count}
            <span class="absolute top-1 right-0.5 xl:static xl:ml-auto"><CountBadge count={item.count} label={item.countLabel} /></span>
          {/if}
        </a>
      </li>
    {/each}
  </ul>

  <div class="hidden xl:block">
    <Button variant="gradient" size="lg" shape="pill" icon="pen" block onclick={startCompose}>Beitrag verfassen</Button>
  </div>
  <div class="xl:hidden">
    <IconButton label="Beitrag verfassen" icon="pen" variant="solid" size="lg" shape="round" onclick={startCompose} />
  </div>

  <div class="mt-auto w-full">
    <ProfileMini />
  </div>
</nav>
