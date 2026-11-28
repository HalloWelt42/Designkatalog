<script>
  // dateiregie/radio - Optionsfeld (Abschnitt 4 radio): rund wie der Haken, 18 px, 1,5 px Rand --dr-rand-stark.
  // Gewählt: Akzentfläche mit Punkt 6 px in --dr-auf-akzent (Fläche statt Ring). Mit Inhalt steht das Wort daneben
  // (Beschriftung wie A5, ganze Fläche klickbar, Fokus färbt die Beschriftung); help als Satz darunter.
  // Pfeiltasten wechseln innerhalb gleicher name (Verhalten des Systems).
  import { RADIO, CHOICE_LABEL, HELP } from './classes.js';

  /**
   * @type {{
   *   group?: string, value: string, name: string, label?: string, help?: string, disabled?: boolean,
   *   class?: string, children?: import('svelte').Snippet, [key: string]: any
   * }}
   */
  let { group = $bindable(''), value, name, label, help, disabled = false, class: className = '', children, ...rest } = $props();
  const uid = $props.id();
</script>

{#if children}
  <span data-el="dateiregie/radio" class={['inline-grid gap-0.5', className]}>
    <label class={CHOICE_LABEL}>
      <input type="radio" bind:group {value} {name} {disabled} aria-describedby={help ? `${uid}-hilfe` : undefined} class={RADIO} {...rest} />
      <span>{@render children()}</span>
    </label>
    {#if help}<span id="{uid}-hilfe" class={[HELP, 'pl-[1.625rem]']}>{help}</span>{/if}
  </span>
{:else}
  <input type="radio" data-el="dateiregie/radio" bind:group {value} {name} {disabled} aria-label={label} class={[RADIO, className]} {...rest} />
{/if}
