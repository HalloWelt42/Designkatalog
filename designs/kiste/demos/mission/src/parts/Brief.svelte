<script>
  // kiste/mission-brief - Steckbrief der Mission: Titelbild ganz eingepasst, Name, Abschnitt und Eckdaten als
  // Begriffsliste, die Besatzung des Leitstands mit Avatar, Name und Aufgabe. variant ziel zeigt stattdessen das Ziel
  // mit seinem Bild und seinen Eckdaten.
  import { Panel, AspectRatio, Properties, MediaObject, Avatar } from '@designkatalog/kiste';
  import { Bild } from '@designkatalog/demo-kit';
  import { mission, personById, titelbild, bildFuer } from '@designkatalog/demo-content';
  import { target } from '../data.js';

  /** @type {{ variant?: 'mission' | 'ziel' }} */
  let { variant = 'mission' } = $props();

  const picture = $derived(variant === 'ziel' ? bildFuer('mission') : titelbild('kiste', 'mission'));
</script>

<Panel title={variant === 'ziel' ? 'Ziel' : 'Mission'}>
  <div data-el="kiste/mission-brief" class="grid min-w-0 gap-3">
    <AspectRatio ratio={variant === 'ziel' ? 'square' : 'photo'}>
      {#snippet cover()}<Bild bild={picture} alt={variant === 'ziel' ? 'Der Mond als Ziel der Mission' : `Titelbild ${mission.name}`} eager />{/snippet}
    </AspectRatio>
    {#if variant === 'ziel'}
      <Properties label="Ziel der Mission" items={target} />
    {:else}
      <Properties
        label="Eckdaten der Mission"
        items={[
          { key: 'Name', value: mission.name },
          { key: 'Abschnitt', value: mission.phase },
          { key: 'Gestartet', value: 'vor 3 Tagen' },
          { key: 'Leitstand', value: 'Bremen, Saal 2' },
        ]}
      />
      <ul class="grid gap-2" aria-label="Besatzung des Leitstands">
        {#each mission.crew as member (member.id)}
          {@const who = personById(member.id)}
          <li>
            <MediaObject title={who.name} sub={member.role}>
              {#snippet media()}<Avatar name={who.name} status={member.id === 'p8' ? 'verbunden' : undefined} statusLabel="im Dienst" />{/snippet}
            </MediaObject>
          </li>
        {/each}
      </ul>
    {/if}
  </div>
</Panel>
