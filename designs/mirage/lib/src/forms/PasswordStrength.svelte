<script>
  // mirage/password-strength - Anzeige der Kennwortstärke: vier Balken füllen sich rot, bernstein, smaragd,
  // darunter die Stufe in Worten und auf Wunsch die erfüllten Regeln mit Häkchen.
  import Icon from '../icons/Icon.svelte';
  import { PASSWORD_RULES, STRENGTH_LABELS, ratePassword } from './password.js';

  /** @type {{ value?: string, rules?: boolean, id?: string, class?: string }} */
  let { value = '', rules = false, id, class: className = '' } = $props();

  const rating = $derived(ratePassword(value));
  const fill = ['', 'bg-red-500', 'bg-amber-500', 'bg-emerald-400', 'bg-emerald-500'];
  const text = [
    'text-zinc-500 dark:text-white/60',
    'text-red-500 dark:text-red-400',
    'text-amber-600 dark:text-amber-400',
    'text-emerald-600 dark:text-emerald-400',
    'text-emerald-600 dark:text-emerald-400',
  ];
</script>

<div data-el="mirage/password-strength" {id} class={['space-y-2', className]}>
  <div class="flex gap-1.5" aria-hidden="true">
    {#each [1, 2, 3, 4] as step (step)}
      <span
        class={[
          'h-1 flex-1 rounded-full transition duration-300',
          value && rating.score >= step ? fill[rating.score] : 'bg-zinc-800/10 dark:bg-white/10',
        ]}
      ></span>
    {/each}
  </div>
  <p class={['text-xs font-medium', text[value ? rating.score : 0]]} aria-live="polite">
    Stärke: {value ? STRENGTH_LABELS[rating.score] : 'noch leer'}
  </p>
  {#if rules}
    <ul class="grid grid-cols-1 gap-1 text-xs sm:grid-cols-2">
      {#each PASSWORD_RULES as rule (rule.id)}
        {@const ok = rating.passed.has(rule.id)}
        <li class={['flex items-center gap-2 transition duration-200', ok ? 'text-emerald-600 dark:text-emerald-400' : 'text-zinc-500 dark:text-white/50']}>
          <Icon name={ok ? 'check' : 'circle'} variant={ok ? 'solid' : 'regular'} class="w-3 text-center text-[0.7rem]" />
          {rule.label}
          <span class="sr-only">{ok ? 'erfüllt' : 'offen'}</span>
        </li>
      {/each}
    </ul>
  {/if}
</div>
