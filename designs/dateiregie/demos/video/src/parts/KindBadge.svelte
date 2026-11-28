<script>
  // dateiregie/video-kind - Art des Titels als neutrales Schildchen; die Kategoriefarbe trägt nur das Symbol.
  import { Badge, Icon, ART_TEXT } from '@designkatalog/dateiregie';
  import { styleOf } from '../library.js';

  /** @type {{ kind: string }} */
  let { kind } = $props();
  const style = $derived(styleOf(kind));
</script>

<span data-el="dateiregie/video-kind" class="inline-flex">
  <Badge tone="neutral"><span data-art={style.art} class={ART_TEXT}><Icon name={style.icon} /></span>{kind}</Badge>
</span>
