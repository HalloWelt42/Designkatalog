<script>
  // dateiregie/social-post-actions - Aktionen am Beitrag: Gefällt mir und Merken als Umschalter, Kommentare klappt die
  // Antworten auf, Teilen kopiert den Verweis. Je Taste Symbol und Zahl; das Wort erscheint, sobald die Tafel breit
  // genug ist, sonst trägt es die Beschriftung für Vorleser.
  import { ToggleButton, Button } from '@designkatalog/dateiregie';
  import { likesOf, isLiked, isSaved, toggleLike, toggleSave, copyLink } from '../lib/social.svelte.js';

  /** @type {{ post: import('../lib/social.svelte.js').Post, phone?: boolean, commentsShown?: boolean }} */
  let { post, phone = false, commentsShown = $bindable(false) } = $props();

  const size = $derived(phone ? 'lg' : 'md');
  const WORD = '@max-[34rem]/tafel:dr-nur-vorleser';
</script>

<div data-el="dateiregie/social-post-actions" role="group" aria-label="Aktionen" class="flex flex-wrap items-center gap-2 border-t border-dr-rand pt-3">
  <ToggleButton pressed={isLiked(post.id)} onchange={() => toggleLike(post.id)} {size} icon="heart" count={likesOf(post)} aria-label="Gefällt mir">
    <span class={WORD}>Gefällt mir</span>
  </ToggleButton>
  <Button {size} icon="comment" count={post.comments} aria-expanded={commentsShown} aria-label="Kommentare" onclick={() => (commentsShown = !commentsShown)}>
    <span class={WORD}>Kommentare</span>
  </Button>
  <Button {size} icon="share-nodes" count={post.shares} aria-label="Teilen, Verweis kopieren" onclick={() => copyLink(post.id)}>
    <span class={WORD}>Teilen</span>
  </Button>
  <ToggleButton pressed={isSaved(post.id)} onchange={() => toggleSave(post.id)} {size} icon="bookmark" aria-label={isSaved(post.id) ? 'Gemerkt' : 'Merken'} class="ml-auto">
    <span class={WORD}>{isSaved(post.id) ? 'Gemerkt' : 'Merken'}</span>
  </ToggleButton>
</div>
