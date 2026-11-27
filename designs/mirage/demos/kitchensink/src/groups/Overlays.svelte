<script>
  import { Dialog, Drawer, Menu, Tooltip, Popover, OverlayClose } from '@designkatalog/mirage';
  import Specimen from '../Specimen.svelte';

  // Knöpfe der Vorlage (Modal-Block, Modal-Abbruch, Pillen-Taste) nur für die Muster
  const primary =
    'rounded-xl bg-gray-900 px-6 py-3 text-sm font-semibold text-white transition duration-200 hover:bg-gray-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400/70 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-100';
  const secondary =
    'rounded-xl bg-zinc-200 px-6 py-3 text-center text-sm font-medium transition duration-200 ease-in-out hover:bg-zinc-800 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400/70 dark:bg-slate-700/30 dark:hover:bg-slate-700/40';
  const trigger =
    'inline-flex items-center gap-2 rounded-full bg-zinc-200/60 px-4 py-2 text-sm transition duration-200 hover:bg-zinc-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400/70 dark:bg-slate-950/30 dark:ring-1 dark:ring-slate-700/50 dark:ring-inset dark:hover:bg-cloud/70';
  const field =
    'block w-full rounded-full border-0 bg-gray-100 px-5 py-3 text-base ring-1 ring-black/5 placeholder:text-gray-400 focus:ring-2 focus:ring-violet-400/70 sm:text-sm dark:bg-white/5 dark:ring-white/10';

  let newsletter = $state(false);
  let confirm = $state(false);
  let locked = $state(false);
  let drawer = $state(false);
  let sheet = $state(false);
  let lastAction = $state('noch keine');

  const actionItems = [
    { label: 'Bearbeiten', icon: 'pen', shortcut: 'E', onselect: () => (lastAction = 'Bearbeiten') },
    { label: 'Kopieren', icon: 'copy', shortcut: 'Strg C', onselect: () => (lastAction = 'Kopieren') },
    { label: 'Teilen', icon: 'share-nodes', onselect: () => (lastAction = 'Teilen') },
    { label: 'Verschieben', icon: 'folder', disabled: true },
    { separator: true },
    { label: 'Löschen', icon: 'trash', tone: 'danger', onselect: () => (lastAction = 'Löschen') },
  ];
</script>

<Specimen id="mirage/dialog">
  <div class="flex flex-wrap items-center gap-3">
    <button type="button" class={trigger} onclick={() => (newsletter = true)}>Newsletter-Dialog</button>
    <button type="button" class={trigger} onclick={() => (confirm = true)}>Bestätigung</button>
    <button type="button" class={trigger} onclick={() => (locked = true)}>Ohne Schließen</button>
  </div>

  <Dialog
    bind:open={newsletter}
    icon="envelope-open-text"
    title="Neuigkeiten erhalten"
    description="Einmal im Monat ein kurzer Brief mit Hinweisen zum Projekt."
    initialFocus="input"
  >
    <form class="flex flex-col gap-3" onsubmit={(event) => { event.preventDefault(); newsletter = false; }}>
      <label class="sr-only" for="muster-dialog-mail">E-Mail</label>
      <input id="muster-dialog-mail" type="email" required class={field} placeholder="name@beispiel.de" autocomplete="email" />
      <button type="submit" class={primary}>Anmelden</button>
      <p class="text-center text-xs text-gray-400 dark:text-gray-500">Abmelden geht jederzeit.</p>
    </form>
  </Dialog>

  <Dialog bind:open={confirm} glow="violet" align="start" title="Entwurf verwerfen?" description="Alle Änderungen seit dem letzten Speichern gehen verloren.">
    {#snippet actions()}
      <button type="button" class={secondary} onclick={() => (confirm = false)}>Abbrechen</button>
      <button type="button" class={primary} onclick={() => (confirm = false)}>Verwerfen</button>
    {/snippet}
  </Dialog>

  <Dialog bind:open={locked} glow="cyan" dismissible={false} icon="hourglass-half" title="Bitte kurz warten" description="Dieser Dialog schließt nur über die Taste.">
    {#snippet actions()}
      <button type="button" class={primary} onclick={() => (locked = false)}>Verstanden</button>
    {/snippet}
  </Dialog>
</Specimen>

<Specimen id="mirage/overlay-backdrop">
  <div class="relative h-40 overflow-hidden rounded-xl bg-[linear-gradient(135deg,var(--color-violet-300),var(--color-cyan-200))] dark:bg-[linear-gradient(135deg,var(--color-violet-900),var(--color-cyan-950))]">
    <div class="grid h-full place-items-center text-2xl font-semibold text-gray-800 dark:text-white">Inhalt dahinter</div>
    <div data-el="mirage/overlay-backdrop" class="absolute inset-0 bg-black/50 backdrop-blur-xs"></div>
  </div>
</Specimen>

<Specimen id="mirage/overlay-close">
  <div class="relative h-20 max-w-xs rounded-2xl bg-white ring-1 ring-black/5 dark:bg-mirage dark:ring-white/10">
    <OverlayClose />
  </div>
</Specimen>

<Specimen id="mirage/drawer">
  <button type="button" class={trigger} onclick={() => (drawer = true)}>Schublade rechts öffnen</button>
  <Drawer bind:open={drawer} title="Filter" description="Auswahl einschränken">
    <div class="space-y-4 text-sm text-gray-600 dark:text-zinc-400">
      {#each ['Neu', 'Beliebt', 'Kostenlos', 'Mit Anleitung'] as label (label)}
        <label class="flex items-center gap-3">
          <input type="checkbox" class="size-4 rounded border-gray-300 text-violet-600 focus:ring-violet-400/70 dark:border-white/20 dark:bg-white/5" />
          {label}
        </label>
      {/each}
      {#each Array(6) as _, i (i)}
        <p class="leading-relaxed">Weiterer Hinweistext {i + 1}, damit der eigene Bildlauf der Schublade sichtbar wird.</p>
      {/each}
    </div>
    {#snippet footer()}
      <button type="button" class={secondary} onclick={() => (drawer = false)}>Zurücksetzen</button>
      <button type="button" class={primary} onclick={() => (drawer = false)}>Anwenden</button>
    {/snippet}
  </Drawer>
</Specimen>

<Specimen id="mirage/drawer-bottom">
  <button type="button" class={trigger} onclick={() => (sheet = true)}>Blatt unten öffnen</button>
  <Drawer bind:open={sheet} side="bottom" title="Teilen" description="Ziel auswählen">
    <div class="grid grid-cols-3 gap-3 text-center text-sm">
      {#each ['Kopieren', 'Nachricht', 'Post', 'Drucken', 'Speichern', 'Mehr'] as label (label)}
        <button type="button" class="rounded-xl bg-gray-100 px-3 py-4 transition duration-200 hover:bg-gray-200 dark:bg-white/5 dark:hover:bg-white/10" onclick={() => (sheet = false)}>{label}</button>
      {/each}
    </div>
  </Drawer>
</Specimen>

<Specimen id="mirage/menu">
  <div class="flex min-h-80 flex-wrap items-start gap-4">
    <Menu label="Aktionen" icon="bolt" items={actionItems} />
    <Menu label="Mehr" iconOnly items={actionItems} placement="bottom-start" />
    <Menu label="Deaktiviert" items={actionItems} disabled />
    <Menu label="Offen" items={actionItems} open />
    <span class="w-full text-sm text-gray-600 dark:text-zinc-400">Zuletzt gewählt: {lastAction}</span>
  </div>
</Specimen>

<Specimen id="mirage/menu-item">
  <div role="menu" aria-label="Muster" class="max-w-xs rounded-xl bg-white p-1.5 shadow-xl ring-1 shadow-black/5 ring-zinc-200/80 dark:bg-mirage dark:text-white dark:ring-zinc-700/70">
    <button data-el="mirage/menu-item" role="menuitem" type="button" class="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm ring-1 ring-transparent transition hover:bg-snow-flurry-50/70 hover:ring-snow-flurry-100 dark:hover:bg-violet-400/40 dark:hover:ring-violet-400/70">Normal (überfahren)</button>
    <button role="menuitem" type="button" class="flex w-full items-center gap-3 rounded-lg bg-snow-flurry-50/70 px-3 py-2 text-left text-sm ring-1 ring-snow-flurry-100 dark:bg-violet-400/40 dark:ring-violet-400/70">Hervorgehoben</button>
    <button role="menuitem" type="button" aria-disabled="true" class="flex w-full cursor-not-allowed items-center gap-3 rounded-lg px-3 py-2 text-left text-sm opacity-40">Deaktiviert</button>
    <button role="menuitem" type="button" class="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm text-red-600 ring-1 ring-transparent transition hover:bg-red-50 hover:ring-red-100 dark:text-red-400 dark:hover:bg-red-900/20 dark:hover:ring-red-900/40">Löschen</button>
  </div>
</Specimen>

<Specimen id="mirage/tooltip">
  <div class="flex flex-wrap items-center gap-6 py-10 pl-16">
    <Tooltip text="Oben">
      <button type="button" class={trigger}>Oben</button>
    </Tooltip>
    <Tooltip text="Unten mit etwas mehr Text" placement="bottom">
      <button type="button" class={trigger}>Unten</button>
    </Tooltip>
    <Tooltip text="Links" placement="left">
      <button type="button" class={trigger}>Links</button>
    </Tooltip>
    <Tooltip text="Rechts" placement="right">
      <button type="button" class={trigger}>Rechts</button>
    </Tooltip>
    <Tooltip text="Immer sichtbar" open>
      <span class="text-sm text-gray-600 dark:text-zinc-400">Offen</span>
    </Tooltip>
  </div>
</Specimen>

<Specimen id="mirage/popover">
  <div class="flex min-h-64 flex-wrap items-start gap-4">
    <Popover title="Was heißt das?" text="Ein kurzer Hinweistext erklärt den Begriff in einem Satz.">
      <a href="#top" class="inline-flex items-center gap-1.5 text-sm font-medium text-indigo-600 hover:text-indigo-500 dark:text-indigo-400">Mehr lesen</a>
    </Popover>
    <Popover label="Mit Aktionen" icon="sliders" title="Ansicht anpassen" text="Wähle, was angezeigt wird.">
      <div class="flex gap-2">
        <button type="button" class="rounded-lg bg-gray-900 px-3 py-1.5 text-xs font-semibold text-white dark:bg-white dark:text-gray-900">Übernehmen</button>
        <button type="button" class="rounded-lg bg-zinc-200 px-3 py-1.5 text-xs font-medium dark:bg-slate-700/30">Zurück</button>
      </div>
    </Popover>
    <Popover label="Offen" title="Geöffnet" text="So sieht das Infofenster offen aus." open />
  </div>
</Specimen>
