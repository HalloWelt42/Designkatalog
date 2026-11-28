<script>
  // strukturblick/status-bar - Fußleiste der Schale (Vorgabe B14): links Format (Marke) und Größe, Stand,
  // Prüfergebnis (keine Fehler gut, Fehler, Warnung); rechts Ablage mit Lampe (abgelegt gut, wird abgelegt warn,
  // ohne Server mit Erdkugel), Dienste mit Lampe und die Fassung in Mono. Etikettgröße, Höhe --sb-fuss-hoehe.
  // Teile brechen nie in sich um; bei Platzmangel (große Schrift, schmale Schale) rutschen ganze Teile in eine
  // weitere Zeile, die rechte Gruppe bleibt rechtsbündig. Nichts wird abgeschnitten.
  import Icon from '../foundations/Icon.svelte';
  import FormatBadge from '../display/FormatBadge.svelte';
  import StatusDot from '../display/StatusDot.svelte';
  import { BAR_FOOT } from './classes.js';

  /**
   * @typedef {{ tone: 'good' | 'warn' | 'error', label: string }} Check
   * @typedef {{ tone?: 'good' | 'warn' | 'error' | 'idle', label: string, offline?: boolean }} Storage
   * @typedef {{ tone: 'good' | 'warn' | 'error' | 'idle', label: string }} Service
   * @type {{
   *   format?: string, size?: string, revision?: number | string, check?: Check, storage?: Storage,
   *   services?: Service[], version?: string, label?: string, children?: import('svelte').Snippet, class?: string
   * }}
   */
  let { format, size, revision, check, storage, services = [], version, label = 'Zustand', children, class: className = '' } = $props();

  const checkIcon = { good: 'circle-check', warn: 'triangle-exclamation', error: 'circle-xmark' };
  const checkTone = { good: 'text-sb-gut', warn: 'text-sb-warn', error: 'text-sb-fehler' };
  const part = 'flex shrink-0 items-center gap-2';
</script>

<footer
  data-el="strukturblick/status-bar"
  aria-label={label}
  class={['flex min-h-(--sb-fuss-hoehe) min-w-0 flex-wrap items-center gap-x-4 gap-y-0.5 px-3 py-0.5 text-sb-marke whitespace-nowrap text-sb-text-2', BAR_FOOT, className]}
>
  {#if format || size}
    <span class={part}>
      {#if format}<FormatBadge {format} />{/if}
      {#if size}<span>{size}</span>{/if}
    </span>
  {/if}
  {#if revision !== undefined}
    <span class={part}><Icon name="code-branch" class="text-sb-text-3" /> Stand {revision}</span>
  {/if}
  {#if check}
    <span class={part}><Icon name={checkIcon[check.tone]} class={checkTone[check.tone]} /> {check.label}</span>
  {/if}
  {@render children?.()}
  <span class="ml-auto flex min-w-0 flex-wrap items-center justify-end gap-x-4 gap-y-0.5">
    {#if storage}
      <span class={part}>
        {#if storage.offline}<Icon name="globe" class="text-sb-text-3" />{:else}<StatusDot tone={storage.tone ?? 'good'} />{/if}
        {storage.label}
      </span>
    {/if}
    {#each services as service (service.label)}
      <span class={part}><StatusDot tone={service.tone} /> {service.label}</span>
    {/each}
    {#if version}<span class={[part, 'font-sb-mono']}>{version}</span>{/if}
  </span>
</footer>
