<script>
  // mirage/logo-cloud - Logo-Reihe (Vorgabe C12): Überzeile in Großbuchstaben, darunter umbrechende,
  // zentrierte Reihe aus Logos (Abstand 40 / 20 px), je Logo 70 % deckend und beim Überfahren voll (200 ms),
  // am Ende ein unterstrichener Textlink. Steigt beim Hereinrollen 10 px auf (0.7 s, power2.out).
  import LogoPlaceholder from './LogoPlaceholder.svelte';
  import { reveal } from '../effects/reveal.js';

  /**
   * @type {{
   *   title?: string,
   *   logos: Array<{ name: string, href?: string, shape?: 'orbit' | 'stack' | 'wave' | 'hex' | 'spark' | 'bars' }>,
   *   link?: { label: string, href: string } | null,
   *   class?: string
   * }}
   */
  let { title = '', logos, link = null, class: className = 'my-16 lg:my-24' } = $props();

  const uid = $props.id();
  const headingId = `${uid}-title`;
</script>

<section data-el="mirage/logo-cloud" class={className} aria-labelledby={title ? headingId : undefined}>
  <div class="flex flex-col items-center gap-6" use:reveal={{ y: 10, duration: 0.7, ease: 'power2.out' }}>
    {#if title}
      <h2 id={headingId} class="text-sm font-medium tracking-wide text-gray-500 uppercase dark:text-zinc-500">{title}</h2>
    {/if}
    <div class="flex flex-wrap items-center justify-center gap-x-10 gap-y-5">
      {#each logos as logo (logo.name)}
        <svelte:element
          this={logo.href ? 'a' : 'span'}
          href={logo.href}
          class="rounded-md opacity-70 transition duration-200 hover:opacity-100 focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-indigo-400/70 focus-visible:outline-none"
        >
          <LogoPlaceholder name={logo.name} shape={logo.shape} />
        </svelte:element>
      {/each}
      {#if link}
        <a
          href={link.href}
          class="text-sm text-gray-500 underline decoration-gray-300 underline-offset-4 transition duration-200 hover:text-gray-700 dark:text-zinc-500 dark:decoration-zinc-700 dark:hover:text-zinc-300"
        >
          {link.label}
        </a>
      {/if}
    </div>
  </div>
</section>
