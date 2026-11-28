<script>
  // mirage/docs-pager - Weiter-Karten am Ende einer Doku-Seite (G6): zwei Kacheln (grau, dunkel Mirage),
  // Kopfzeile gedämpft mit Pfeil, darunter der Titel; beim Überfahren dunkler (dunkel Haiti mit Ring).
  // Am Telefon untereinander, Weiter zuerst. Optional der Bearbeiten-Link darunter.
  import { FOCUS_RING } from '../overlays/classes.js';
  import NavArrow from './NavArrow.svelte';

  /**
   * @typedef {{ href: string, title: string, label?: string }} PagerLink
   * @type {{ prev?: PagerLink | null, next?: PagerLink | null, editHref?: string, editLabel?: string, class?: string }}
   */
  let { prev = null, next = null, editHref = '', editLabel = 'Diese Seite bearbeiten', class: className = '' } = $props();

  const card =
    'grid w-full max-w-72 grid-cols-1 gap-0.5 rounded-xl bg-zinc-100/80 p-5 transition duration-300 ease-in-out hover:bg-zinc-200/60 dark:bg-mirage dark:ring-1 dark:ring-transparent dark:hover:bg-haiti dark:hover:ring-cloud';
</script>

<div data-el="mirage/docs-pager" class={className}>
  <hr class="mt-8 dark:border-gray-700" />
  <!-- nebeneinander (ab sm) beide Karten gleich hoch -->
  <div class={['mt-5 flex flex-col-reverse items-center gap-x-6 gap-y-4 sm:flex-row sm:items-stretch', prev ? 'justify-between' : 'justify-end']}>
    {#if prev}
      <a href={prev.href} rel="prev" class={[card, FOCUS_RING]}>
        <div class="self-center justify-self-start">
          <div class="flex items-center justify-start gap-1.5 opacity-60">
            <NavArrow flip class="size-3" />
            <div class="text-sm">{prev.label ?? 'Zurück'}</div>
          </div>
          <div class="pt-1">{prev.title}</div>
        </div>
      </a>
    {/if}
    {#if next}
      <a href={next.href} rel="next" class={[card, FOCUS_RING]}>
        <div class="self-center justify-self-end text-right">
          <div class="flex items-center justify-end gap-1.5 opacity-60">
            <div class="text-sm">{next.label ?? 'Weiter'}</div>
            <NavArrow class="size-3" />
          </div>
          <div class="pt-1">{next.title}</div>
        </div>
      </a>
    {/if}
  </div>
  {#if editHref}
    <div class="pt-5 text-center sm:text-left">
      <a href={editHref} class={['rounded text-sm tracking-wide text-gray-500 underline underline-offset-4 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-100', FOCUS_RING]}>
        {editLabel}
      </a>
    </div>
  {/if}
</div>
