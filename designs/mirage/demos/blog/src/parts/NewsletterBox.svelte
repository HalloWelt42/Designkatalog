<script>
  // Kasten der Seitenleiste: neue Beiträge per Post, mit Anmeldeformular (sendet nichts).
  import { Icon } from '@designkatalog/mirage';
  import NewsletterForm from './NewsletterForm.svelte';
</script>

<section data-el="mirage/blog-newsletter" class="relative isolate overflow-hidden rounded-2xl bg-cyan-50/50 p-6 ring-1 ring-black/5 dark:bg-mirage dark:ring-white/10" aria-labelledby="post-titel">
  <div class="pointer-events-none absolute -top-8 -right-8 -z-10 size-32 rounded-full bg-cyan-400/40 blur-3xl dark:bg-cyan-500/20" aria-hidden="true"></div>
  <div class="grid size-10 place-items-center rounded-xl bg-mint-tile text-gray-800 dark:bg-indigo-400 dark:text-black" aria-hidden="true">
    <Icon name="envelope-open-text" />
  </div>
  <h2 id="post-titel" class="mt-4 text-lg font-semibold text-gray-900 dark:text-white">Neue Beiträge per Post</h2>
  <p class="mt-1 mb-4 text-sm leading-relaxed text-gray-600 dark:text-zinc-400">Etwa zweimal im Monat, ohne Werbung, jederzeit abbestellbar.</p>
  <NewsletterForm compact />
</section>
