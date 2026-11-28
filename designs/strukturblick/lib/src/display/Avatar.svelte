<script>
  // strukturblick/avatar - Avatar (Abschnitt 4, ergänzt): quadratisch ohne Rundung mit festen Maßen, Initialen in Mono 600
  // im Akzent auf weichem Akzent, Lichtkante ringsum. Gerät oder Dienst als Symbol (icon). Größen sm (Zeile minus 8 px),
  // md (Knopfhöhe, Vorgabe), lg (Telefon 48 px). Nimmt nie die volle Breite (Lehre 1). label wird Hinweis und Vorlesertext.
  import Icon from '../foundations/Icon.svelte';

  /** @type {{ label: string, initials?: string, icon?: string, size?: 'sm' | 'md' | 'lg', class?: string }} */
  let { label, initials, icon, size = 'md', class: className = '' } = $props();

  const sizes = {
    sm: 'size-[calc(var(--sb-zeile)-0.5rem)] text-sb-marke',
    md: 'size-(--sb-knopf-hoehe) text-sb-klein',
    lg: 'size-12 text-sb-gross',
  };
  const letters = $derived(
    initials ??
      label
        .split(/[\s.-]+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((w) => w[0].toUpperCase())
        .join(''),
  );
</script>

<span
  data-el="strukturblick/avatar"
  role="img"
  aria-label={label}
  title={label}
  class={['inline-flex shrink-0 items-center justify-center bg-sb-akzent-weich font-sb-mono font-semibold text-sb-akzent select-none sb-lichtkante', sizes[size], className]}
>
  {#if icon}<Icon name={icon} />{:else}<span aria-hidden="true">{letters}</span>{/if}
</span>
