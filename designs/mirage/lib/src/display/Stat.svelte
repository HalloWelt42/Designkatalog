<script>
  // mirage/stat - Statistik neutral (C19, Abo): gray-100 (dunkel mirage), Zahl 36 px 600, Bezeichnung 14 px gedämpft.
  // mirage/stat-emerald - getönt: Verlauf emerald-50 zu emerald-100, Zahl fett smaragd (Vergleich).
  // mirage/stat-gray - Gegenpart: Verlauf gray-50 zu gray-100, Zahl grau.
  /** @type {{ variant?: 'neutral' | 'emerald' | 'gray', value: string, label: string, class?: string }} */
  let { variant = 'neutral', value, label, class: className = '' } = $props();

  const ids = { neutral: 'mirage/stat', emerald: 'mirage/stat-emerald', gray: 'mirage/stat-gray' };
  const surfaces = {
    neutral: 'bg-gray-100 dark:bg-mirage',
    emerald: 'bg-gradient-to-br from-emerald-50 to-emerald-100 dark:from-emerald-950/50 dark:to-emerald-900/30',
    gray: 'bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800',
  };
  const values = {
    neutral: 'text-4xl font-semibold',
    emerald: 'text-4xl font-bold text-emerald-600 dark:text-emerald-400',
    gray: 'text-4xl font-bold text-gray-600 dark:text-gray-400',
  };
  const labels = {
    neutral: 'mt-2 text-sm text-gray-600 dark:text-zinc-400',
    emerald: 'mt-2 text-sm text-emerald-700 dark:text-emerald-300',
    gray: 'mt-2 text-sm text-gray-600 dark:text-gray-400',
  };
</script>

<div data-el={ids[variant]} class={['h-full', 'rounded-2xl p-6 text-center', surfaces[variant], className]}>
  <div class={['tabular-nums', values[variant]]}>{value}</div>
  <div class={labels[variant]}>{label}</div>
</div>
