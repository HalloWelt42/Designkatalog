<script>
  // dateiregie/error-page - Fehlerseite (Vorgabe 4 und H2/H4): wie Willkommen aufgebaut, mitten in der Fläche,
  // höchstens 34rem breit. Symbol fa-triangle-exclamation 48 px in Gefahrfarbe, Titel 20 px 700 ("Ordner nicht
  // lesbar"), Satz mit Folge, darunter die Einzelheiten als Hinweis in Fehlerfarbe und die Knöpfe ("Neu laden"
  // primär, "Zur Übersicht"). code zeigt eine Fehlerkennung als Etikett über dem Titel (Chakra Petch).
  import Icon from '../foundations/Icon.svelte';
  import Alert from './Alert.svelte';

  /**
   * @type {{ title: string, code?: string, details?: string, icon?: string, class?: string,
   *   actions?: import('svelte').Snippet, children?: import('svelte').Snippet }}
   */
  let { title, code, details, icon = 'triangle-exclamation', class: className = '', actions, children } = $props();
</script>

<div data-el="dateiregie/error-page" role="alert" class={['mx-auto grid max-w-[34rem] justify-items-center gap-3 p-6 text-center text-dr-gross text-dr-text-2', className]}>
  <Icon name={icon} class="text-[3rem] text-dr-gefahr" />
  {#if code}<p class="dr-etikett"><span class="dr-zahl">{code}</span></p>{/if}
  <h1 class="text-dr-titel font-bold text-dr-text">{title}</h1>
  {#if children}<p>{@render children()}</p>{/if}
  {#if details}<Alert tone="fehler" class="w-full text-left"><span class="dr-code">{details}</span></Alert>{/if}
  {#if actions}<div class="mt-1 flex flex-wrap justify-center gap-2">{@render actions()}</div>{/if}
</div>
