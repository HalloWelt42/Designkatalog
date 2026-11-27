<script>
  // mirage/avatar - Avatar als Initialen (Vorgabe 6.2): runder Verlaufskreis, weiße Schrift.
  // Größen der Vorlage: xs 28 px (Rückmeldungen), sm 40 px (Bewertungen), md 80 px, lg 96 px, xl 112 px (Personen).
  /**
   * @type {{
   *   name: string,
   *   size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl',
   *   tone?: 'indigo' | 'emerald' | 'cyan' | 'amber' | 'rose' | 'slate',
   *   class?: string
   * }}
   */
  let { name, size = 'sm', tone = 'indigo', class: className = '' } = $props();

  const sizes = {
    xs: 'size-7 text-xs',
    sm: 'size-10 text-sm',
    md: 'size-20 text-2xl',
    lg: 'size-24 text-3xl',
    xl: 'size-28 text-4xl',
  };
  const tones = {
    indigo: 'from-indigo-400 to-purple-500',
    emerald: 'from-emerald-400 to-teal-500',
    cyan: 'from-cyan-400 to-blue-500',
    amber: 'from-amber-400 to-orange-500',
    rose: 'from-rose-400 to-fuchsia-500',
    slate: 'from-slate-400 to-slate-600',
  };

  const initials = $derived(
    name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() ?? '')
      .join(''),
  );
</script>

<span
  data-el="mirage/avatar"
  role="img"
  aria-label={name}
  class={['grid shrink-0 place-items-center rounded-full bg-gradient-to-br font-medium text-white select-none', sizes[size], tones[tone], className]}
>
  <span aria-hidden="true">{initials}</span>
</span>
