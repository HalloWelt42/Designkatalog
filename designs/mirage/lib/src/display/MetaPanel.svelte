<script>
  // mirage/meta-panel - aufklappbarer Infokasten der Erweiterungsseite (I4): weiß mit Rahmen (dunkel slate-800 50 %), p-6,
  // Kopf mit Überzeile (Seitenkasten) und Pfeil, darin ein Raster aus Kacheln (gray-50, dunkel slate-700 30 %) mit
  // Bezeichnung und Wert; breite Kacheln über zwei Spalten, Werte optional als Link. Ab lg klebend 320 px breit.
  import Collapse from './Collapse.svelte';
  import { FOCUS_RING } from '../helpers/classes.js';

  /**
   * @type {{
   *   title: string,
   *   items: Array<{ label: string, value: string, href?: string, wide?: boolean }>,
   *   open?: boolean,
   *   sticky?: boolean,
   *   class?: string
   * }}
   */
  let { title, items, open = $bindable(true), sticky = false, class: className = '' } = $props();
</script>

<aside data-el="mirage/meta-panel" class={['w-full shrink-0', sticky ? 'lg:sticky lg:top-24 lg:w-80' : '', className]}>
  <div class="rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-slate-800/50">
    <Collapse bind:open>
      {#snippet trigger()}
        <span class="text-sm font-semibold tracking-wider text-gray-500 uppercase dark:text-gray-400">{title}</span>
      {/snippet}
      <dl class="mt-4 grid grid-cols-2 gap-3">
        {#each items as item (item.label)}
          <div class={['rounded-xl bg-gray-50 p-3 dark:bg-slate-700/30', item.wide ? 'col-span-2' : '']}>
            <dt class="text-xs font-medium text-gray-500">{item.label}</dt>
            <dd class="mt-1 text-sm font-medium break-words text-gray-900 dark:text-white">
              {#if item.href}
                <a href={item.href} class={['rounded-sm text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300', FOCUS_RING]}>{item.value}</a>
              {:else}
                {item.value}
              {/if}
            </dd>
          </div>
        {/each}
      </dl>
    </Collapse>
  </div>
</aside>
