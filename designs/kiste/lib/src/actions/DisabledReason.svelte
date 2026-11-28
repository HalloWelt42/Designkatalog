<script>
  // kiste/disabled-reason - Grund einer Sperre (1.13): Zeile klein und leise mit Schloss (fa-lock) direkt unter oder
  // neben dem gesperrten Teil. Knöpfe mit reason setzen sie selbst und zeigen mit aria-describedby und title auf
  // denselben Satz; für andere Teile steht sie allein (id an aria-describedby geben).
  import Icon from '../foundations/Icon.svelte';
  import { REASON } from '../helpers/classes.js';

  /** @type {{ id?: string, text: string, class?: string }} */
  let { id, text, class: className = '' } = $props();
</script>

<span data-el="kiste/disabled-reason" {id} class={[REASON, className]}><Icon name="lock" class="text-ki-icon-klein" />{text}</span>
