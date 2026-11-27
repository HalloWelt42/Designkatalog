<script>
  // mirage/code-inline - Code im Text. prose: wie in der Prosa (Grau, violette Schrift, Gewicht 500).
  // plain: in Merkmalskarten (grau, Schrift erbt). soft: in Schrittlisten (Schwarz bzw. Weiß 5/10 %).
  // package: Paketname ohne Fläche (Monospace 12 px, gedämpft).
  /** @type {{ variant?: 'prose' | 'plain' | 'soft' | 'package', class?: string, children: import('svelte').Snippet }} */
  let { variant = 'prose', class: className = '', children } = $props();

  const variants = {
    prose: 'rounded bg-gray-200 px-1.5 py-0.5 font-mono text-sm font-medium text-purple-600 dark:bg-gray-800 dark:text-purple-300',
    plain: 'rounded bg-gray-200 px-1.5 py-0.5 font-mono text-sm dark:bg-slate-700',
    soft: 'rounded bg-black/5 px-1.5 py-0.5 font-mono text-sm dark:bg-white/10',
    package: 'font-mono text-xs text-gray-500 dark:text-gray-400',
  };
  const ids = {
    prose: 'mirage/code-inline',
    plain: 'mirage/code-inline-plain',
    soft: 'mirage/code-inline-soft',
    package: 'mirage/code-package',
  };
</script>

<code data-el={ids[variant]} class={[variants[variant], className]}>{@render children()}</code>
