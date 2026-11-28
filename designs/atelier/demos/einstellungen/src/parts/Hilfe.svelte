<script>
  // Hinweise zum gewählten Bereich: ein kurzer Absatz, was hier eingestellt wird und was es bewirkt.
  import { Prose } from '@designkatalog/atelier';

  /** @type {{ bereich: string }} */
  let { bereich } = $props();

  const TEXTE = {
    darstellung: ['Hell und Dunkel gelten für alle Fenster. System folgt der Einstellung des Geräts und wechselt mit ihr.', 'Die Schriftgröße vergrößert Schrift und Bedienelemente gemeinsam; Leisten brechen dabei um, nichts wird abgeschnitten.'],
    anzeige: ['Die Vorschau zeigt Helligkeit und Farbwärme am Bild. Solange die Helligkeit automatisch geregelt wird, lässt sie sich nicht von Hand stellen.'],
    ton: ['Der Testton spielt vier Sekunden der Musikdemo mit Lautstärke und Balance. Ton aus sperrt Lautstärke und Testton.'],
    tastatur: ['Die Kürzelliste lässt sich durchsuchen, etwa nach "Bereich" oder "⌘F".'],
    netzwerk: ['Der Rechnername gilt erst, wenn die Schreibweise stimmt. Feste Adressen lassen sich nur bei "Von Hand" eintragen.'],
    speicher: ['Temporäre Dateien legen Programme bei Bedarf neu an. Vor dem Entfernen zeigt eine Rückfrage, was betroffen ist.'],
    info: ['Die Angaben gelten für diesen Rechner. Die Suche nach Aktualisierungen ändert nichts am System.'],
  };
</script>

<Prose>
  {#each TEXTE[bereich] ?? [] as absatz (absatz)}<p>{absatz}</p>{/each}
</Prose>
