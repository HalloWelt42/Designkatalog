<script>
  // Hinweis für neue Besucher auf der Gerätebühne: ein Klick auf das Gerät öffnet das Design.
  // Verschwindet nach dem ersten Klick auf ein Gerät oder über das Schließen und bleibt dann weg (je Browser gemerkt).
  import { onMount } from 'svelte';

  const KEY = 'designkatalog:hinweis-geraet';
  let show = $state(false);

  const remember = () => {
    show = false;
    try {
      localStorage.setItem(KEY, '1');
    } catch {}
  };

  onMount(() => {
    try {
      show = localStorage.getItem(KEY) !== '1';
    } catch {
      show = true;
    }
  });

  function close(event) {
    event.preventDefault();
    event.stopPropagation();
    remember();
  }
</script>

<svelte:window onpagehide={() => show && remember()} />

{#if show}
  <span class="hint" role="note">
    <i class="fa-solid fa-hand-pointer" aria-hidden="true"></i>
    Auf das Gerät klicken, um das Design anzusehen
    <button type="button" class="close" onclick={close} aria-label="Hinweis schließen">
      <i class="fa-solid fa-xmark" aria-hidden="true"></i>
    </button>
  </span>
{/if}

<style>
  .hint {
    position: absolute;
    left: 50%;
    bottom: 0.75rem;
    z-index: 2;
    display: inline-flex;
    align-items: center;
    gap: 0.6rem;
    max-width: calc(100% - 1.5rem);
    padding: 0.45rem 0.45rem 0.45rem 0.9rem;
    border-radius: 999px;
    background: var(--accent);
    color: var(--accent-fg);
    font-weight: 600;
    translate: -50% 0;
    box-shadow: 0 10px 30px -10px rgb(0 0 0 / 0.5);
    animation: hint-in 400ms ease-out;
  }
  .close {
    display: grid;
    place-items: center;
    min-width: 2.25rem;
    min-height: 2.25rem;
    border: 0;
    border-radius: 999px;
    background: rgb(255 255 255 / 0.2);
    color: inherit;
    cursor: pointer;
  }
  @keyframes hint-in {
    from {
      opacity: 0;
      translate: -50% 0.5rem;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .hint {
      animation: none;
    }
  }
</style>
