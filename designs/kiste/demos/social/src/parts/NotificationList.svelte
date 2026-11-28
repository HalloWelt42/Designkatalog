<script>
  // kiste/social-notifications - Mitteilungen als Zeilen auf Papier weich: Avatar, Name, Satz, Zeit und Art als Marke;
  // ungelesene tragen die Marke "neu" in Hilfe-Blau und den Namen in 600. Ein Druck liest die Mitteilung und führt zum
  // Ziel (Beitrag oder Profil). Hover eine Papierstufe tiefer, Fokus Messingfläche.
  import { MediaObject, Avatar, Badge, EmptyState, FOCUS } from '@designkatalog/kiste';
  import { personById } from '@designkatalog/demo-content';
  import { href } from '../lib/router.svelte.js';
  import { markNotification } from '../lib/social.svelte.js';
  import { notificationKinds, notificationTargets } from '../data.js';

  /** @type {{ items: { id: string, kind: string, who: string, text: string, ago: string, unread: boolean }[] }} */
  let { items } = $props();

  /** @param {{ kind: string, who: string }} n */
  function target(n) {
    const t = notificationTargets[n.kind];
    return t.page === 'profil' ? href('profil', n.who) : href(t.page, t.id);
  }

  const ROW =
    'ki-taste block rounded-ki-2 border border-ki-papier-linie bg-ki-papier-weich p-3 text-ki-tinte no-underline shadow-ki-hub hover:bg-ki-papier-tief focus-visible:[&_*]:text-ki-auf-messing';
</script>

<div data-el="kiste/social-notifications" class="min-w-0">
  {#if items.length}
    <ul class="grid gap-2" aria-label="Mitteilungen">
      {#each items as n (n.id)}
        {@const who = personById(n.who)}
        {@const kind = notificationKinds[n.kind]}
        <li>
          <a href={target(n)} onclick={() => markNotification(n.id)} class={[ROW, FOCUS]}>
            <MediaObject title={who.name} sub={n.ago} align="start">
              {#snippet media()}<Avatar name={who.name} size="lg" />{/snippet}
              <span class="grid gap-2">
                <span class={['ki-umbruch', n.unread && 'font-semibold text-ki-tinte']}>{who.name.split(' ')[0]} {n.text}</span>
                <span class="flex flex-wrap gap-1">
                  {#if n.unread}<Badge tone="hilfe" icon="circle" label="neu" />{/if}
                  <Badge icon={kind.icon} label={kind.label} />
                </span>
              </span>
            </MediaObject>
          </a>
        </li>
      {/each}
    </ul>
  {:else}
    <EmptyState icon="bell-slash" title="Nichts in dieser Auswahl" text="Wähle oben eine andere Art von Mitteilung." level={3} />
  {/if}
</div>
