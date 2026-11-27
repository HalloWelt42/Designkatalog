<script>
  // Aktionen unter dem Text: Gefällt mir (zählt mit), Link kopieren (Meldung), Schlagworte als Filterlinks.
  import { ToggleButton, Button } from '@designkatalog/mirage';
  import { reactions } from '../lib/reactions.svelte.js';
  import { toasts } from '../lib/notify.js';
  import { likes } from '../data.js';

  /** @type {{ post: any }} */
  let { post } = $props();

  const liked = $derived(!!reactions.liked[post.id]);
  const count = $derived((likes[post.id] ?? 0) + (liked ? 1 : 0));

  async function share() {
    try {
      await navigator.clipboard.writeText(location.href);
      toasts.push({ tone: 'success', title: 'Link kopiert', text: 'Die Adresse dieses Beitrags liegt in der Zwischenablage.' });
    } catch {
      toasts.push({ tone: 'warning', title: 'Nicht kopiert', text: 'Der Browser hat den Zugriff auf die Zwischenablage abgelehnt.' });
    }
  }
</script>

<div data-el="mirage/blog-article-actions" class="flex flex-wrap items-center gap-3">
  <ToggleButton
    bind:pressed={() => liked, (on) => (reactions.liked[post.id] = on)}
    icon="heart"
    class="min-h-11"
  >
    {liked ? 'Gefällt dir' : 'Gefällt mir'}
    <span class="tabular-nums opacity-70">{count}</span>
  </ToggleButton>
  <Button variant="soft" size="sm" icon="link" onclick={share} class="min-h-11">Link kopieren</Button>
</div>
