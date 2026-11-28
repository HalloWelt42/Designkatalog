<script>
  // dateiregie/navbar - Kopfleiste (Vorgabe B2): 44 px, --dr-leiste, Linie unten. Links Zeichen 36 x 36 (Snippet mark,
  // sonst ein Akzentquadrat) und Name 700; rechts der Zustand als umrandeter Knopf mit Leuchte (mindestens 176 px)
  // und randlose Werkzeugknöpfe mit Symbol und Wort (je mindestens 120 px, 500).
  // Containerabfrage auf die eigene Breite: unter 44rem nur Symbole (36 x 36), unter 28rem auch der Zustand nur
  // als Leuchte. aria-label und Hinweis tragen die Namen weiter. Gesperrte Werkzeuge nennen ihren Grund in der
  // Kurzinfo bei Fokus und Hover (reason). Zusätzliche Teile (etwa ein Menü) kommen über das Snippet children vor
  // die Werkzeuge.
  import Icon from '../foundations/Icon.svelte';
  import Button from '../actions/Button.svelte';
  import StatusLight from '../display/StatusLight.svelte';
  import Tooltip from '../overlays/Tooltip.svelte';
  import { NAVBAR, NAVBAR_BRAND, NAVBAR_MARK, NAVBAR_TOOLS } from './classes.js';

  /**
   * @typedef {{ id: string, label: string, icon: string, iconVariant?: 'solid' | 'regular', hint?: string,
   *   shortcut?: string, disabled?: boolean, reason?: string, pressed?: boolean }} Tool
   * @typedef {{ tone: 'gut' | 'warn' | 'fehler' | 'info' | 'aus', label: string, hint?: string, disabled?: boolean }} Status
   * @type {{
   *   name: string, tools?: Tool[], ontool?: (id: string) => void, status?: Status, onstatus?: () => void,
   *   mark?: import('svelte').Snippet, children?: import('svelte').Snippet, class?: string
   * }}
   */
  let { name, tools = [], ontool, status, onstatus, mark, children, class: className = '' } = $props();

  // unter 44rem Kopfbreite: nur Symbol, quadratisch und mittig
  const TOOL = 'w-full @max-[44rem]/kopf:justify-center @max-[44rem]/kopf:px-0';
  const WORD = '@max-[44rem]/kopf:dr-nur-vorleser';
  // Zustand: umrandet, mindestens 11rem; unter 28rem nur die Leuchte in 36 x 36
  const STATUS =
    'min-w-[11rem] @max-[28rem]/kopf:w-dr-h2 @max-[28rem]/kopf:min-w-0 @max-[28rem]/kopf:justify-center @max-[28rem]/kopf:px-0';
  const STATUS_WORD = '@max-[28rem]/kopf:dr-nur-vorleser';
</script>

<header data-el="dateiregie/navbar" class={[NAVBAR, className]}>
  <div class={NAVBAR_BRAND}>
    {#if mark}{@render mark()}{:else}<span class={NAVBAR_MARK} aria-hidden="true"><Icon name="folder-open" /></span>{/if}
    <span class="min-w-0 truncate">{name}</span>
  </div>
  {#if status}
    <Button
      variant="status"
      class={STATUS}
      aria-label={status.label}
      title={status.hint}
      disabled={status.disabled}
      onclick={onstatus}
    >
      <StatusLight tone={status.tone} />
      <span class={STATUS_WORD}>{status.label}</span>
    </Button>
  {/if}
  {@render children?.()}
  {#if tools.length}
    <div class={NAVBAR_TOOLS} role="group" aria-label="Werkzeuge">
      {#each tools as tool (tool.id)}
        <Tooltip
          text={tool.disabled && tool.reason ? tool.reason : (tool.hint ?? tool.label)}
          shortcut={tool.disabled ? undefined : tool.shortcut}
          reason={tool.disabled && !!tool.reason}
          align="end"
          class="w-full"
        >
          {#snippet children(attrs)}
            <Button
              variant="header"
              icon={tool.icon}
              iconVariant={tool.iconVariant}
              pressed={tool.pressed}
              disabled={tool.disabled}
              aria-label={tool.label}
              class={TOOL}
              onclick={() => ontool?.(tool.id)}
              {...attrs}
            >
              <span class={WORD}>{tool.label}</span>
            </Button>
          {/snippet}
        </Tooltip>
      {/each}
    </div>
  {/if}
</header>
