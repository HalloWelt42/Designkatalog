<script>
  // atelier/icon-link - Verweis mit Symbol (G5): Symbol vor dem Wort mit 4 px Lücke, sonst wie der Verweis (Link):
  // Akzent oder leise, neutraler Unterstrich beim Überfahren, Fokus als Fläche, extern mit Pfeil dahinter, gesperrt
  // mit Grund. Für Hilfe, Ordner in der Kellerwolke, Original im ImageVault.
  import Link from './Link.svelte';

  /**
   * @type {{ href: string, icon: string, iconVariant?: 'solid' | 'regular', tone?: 'akzent' | 'leise' | 'erbt',
   *   external?: boolean, current?: boolean, disabled?: boolean, reason?: string, onclick?: (event: MouseEvent) => void,
   *   class?: string, children: import('svelte').Snippet, [key: string]: any }}
   */
  let { href, icon, iconVariant = 'solid', children, ...rest } = $props();
</script>

<Link data-el="atelier/icon-link" {href} {icon} {iconVariant} {...rest}>{@render children()}</Link>
