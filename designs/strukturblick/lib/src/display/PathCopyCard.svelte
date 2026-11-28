<script>
  // strukturblick/path-copy-card - Inspektor-Karte "Pfad kopieren" (B13): Knopfreihe mit den Schreibweisen des Pfads
  // (jq, JSONPath, Zeiger, auf Wunsch drei Programmiersprachen), darunter das Wertfeld in --klein mit dem Pfad in der
  // gewählten Schreibweise. Ein Klick wählt die Schreibweise und kopiert den Pfad; "kopiert" steht kurz im Titel.
  import Card from './Card.svelte';
  import ValueField from './ValueField.svelte';
  import ToggleButton from '../actions/ToggleButton.svelte';
  import ButtonGroup from '../actions/ButtonGroup.svelte';
  import { jqPath, jsonPath, pointer } from './values.js';

  /**
   * @type {{ segments: (string | number)[], formats?: ('jq' | 'jsonpath' | 'pointer' | 'php' | 'python' | 'typescript')[],
   *   format?: string, root?: string, title?: string, oncopy?: (text: string) => void, class?: string }}
   */
  let {
    segments,
    formats = ['jq', 'jsonpath', 'pointer'],
    format = $bindable('jq'),
    root = 'data',
    title = 'Pfad kopieren',
    oncopy,
    class: className = '',
  } = $props();

  const IDENT = /^[A-Za-z_]\w*$/;
  const dollar = '$';
  const writers = {
    jq: { label: 'jq', write: jqPath },
    jsonpath: { label: 'JSONPath', write: jsonPath },
    pointer: { label: 'Zeiger', write: pointer },
    php: { label: 'PHP', write: (s) => dollar + root + s.map((x) => (typeof x === 'number' ? `[${x}]` : `['${x}']`)).join('') },
    python: { label: 'Python', write: (s) => root + s.map((x) => (typeof x === 'number' ? `[${x}]` : `["${x}"]`)).join('') },
    typescript: {
      label: 'TypeScript',
      write: (s) => root + s.map((x) => (typeof x === 'number' ? `[${x}]` : IDENT.test(x) ? `.${x}` : `["${x}"]`)).join(''),
    },
  };
  const text = $derived(writers[format]?.write(segments) ?? '');
  let copied = $state(false);

  async function pick(next) {
    format = next;
    const out = writers[next].write(segments);
    try {
      await navigator.clipboard?.writeText(out);
      copied = true;
      setTimeout(() => (copied = false), 1600);
    } catch {
      copied = false;
    }
    oncopy?.(out);
  }
</script>

{#snippet aside()}<span class="text-sb-marke font-semibold text-sb-gut" role="status">kopiert</span>{/snippet}

<Card el="strukturblick/path-copy-card" {title} class={className} aside={copied ? aside : undefined}>
    <ButtonGroup label="Schreibweise des Pfads" arrows>
      {#each formats as f (f)}
        <ToggleButton bind:pressed={() => format === f, () => pick(f)}>{writers[f].label}</ToggleButton>
      {/each}
    </ButtonGroup>
    <ValueField size="klein" class="mt-3" label="Pfad">{text}</ValueField>
</Card>
