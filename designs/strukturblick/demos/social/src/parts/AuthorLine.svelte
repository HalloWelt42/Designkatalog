<script>
  // strukturblick/social-author - Kopfzeile eines Beitrags, Kommentars oder Gesprächs: Avatar mit Initialen, Name als
  // Verweis aufs Profil, Kennung in Mono und Zeit. Name und Kennung kürzen, die Zeit bricht nie um.
  import { Avatar } from '@designkatalog/strukturblick';
  import { personById } from '@designkatalog/demo-content';
  import { href } from '../lib/router.svelte.js';

  /** @type {{ id: string, ago?: string, size?: 'sm' | 'md' | 'lg', class?: string }} */
  let { id, ago, size = 'md', class: className = '' } = $props();
  const person = $derived(personById(id));
</script>

<div data-el="strukturblick/social-author" class={['flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1', className]}>
  <Avatar label={person.name} {size} />
  <div class="flex min-w-[min(100%,8rem)] flex-1 flex-wrap items-baseline gap-x-2">
    <a href={href('profil', id)} class="-my-3 inline-block min-w-0 py-3 font-semibold [overflow-wrap:break-word] text-sb-text-1 no-underline hover:text-sb-akzent sb-fokus">{person.name}</a>
    <span class="min-w-0 truncate font-sb-mono text-sb-marke text-sb-text-3">@{person.handle}</span>
  </div>
  {#if ago}<span class="shrink-0 text-sb-marke whitespace-nowrap text-sb-text-3">{ago}</span>{/if}
</div>
