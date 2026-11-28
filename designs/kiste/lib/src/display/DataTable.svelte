<script>
  // kiste/data-table - Tabelle der Rechner-Oberfläche (C15): bald fällig, Packungen, Einkaufsliste, Protokoll. Baut auf
  // der Tabelle der Gruppe content (Kopf haftend, Hover, Zahlen rechtsbündig) und setzt in die Namensspalte das
  // Erscheinungsbild (24 px) mit dem Namen 500. Zellen können Text, Zustandsmarke ({ badge }), Mengentext ({ amount })
  // oder Code-Stempel ({ code }) sein. selectable macht das Erscheinungsbild zum Wahlknopf je Zeile (aria-pressed,
  // gewählt Tintenfläche mit Haken, 1.13), selected ist bindbar; leere Zeilen stehen leise. Eine Kennung, zwei
  // Fassungen nach der eigenen Breite: ab 36rem Feldbreite die Tabelle, schmaler (Telefon, 5.2) eine Liste von
  // Eintragszeilen, deren Unterzeile die übrigen Spalten trägt. checkable (Einkaufsliste, r23) setzt vorn eine Spalte mit
  // dem Kästchen der Gruppe forms; checked ist bindbar, die Zeile bleibt ruhig (abhaken ist keine Wahl).
  import Table from '../content/Table.svelte';
  import Appearance from './Appearance.svelte';
  import Badge from './Badge.svelte';
  import Amount from './Amount.svelte';
  import CodeStamp from './CodeStamp.svelte';
  import EntryList from './EntryList.svelte';
  import EntryRow from './EntryRow.svelte';
  import Checkbox from '../forms/Checkbox.svelte';

  /**
   * @type {{ columns: { key: string, label: string, numeric?: boolean, nowrap?: boolean, width?: string }[],
   *   rows: { id: string, name: string, icon?: string, tone?: any, empty?: boolean, href?: string, [key: string]: any }[],
   *   caption?: string, selectable?: boolean, selected?: string[], checkable?: boolean, checked?: string[], checkLabel?: string, sticky?: boolean, height?: 'kurz' | 'mittel', class?: string }}
   */
  let { columns = [], rows = [], caption, selectable = false, selected = $bindable([]), checkable = false, checked = $bindable([]), checkLabel = 'Erledigt', sticky = true, height, class: className = '' } = $props();

  const all = $derived([...(checkable ? [{ key: 'kaestchen', label: checkLabel, width: '3rem' }] : []), { key: 'name', label: 'Name' }, ...columns]);
  const muted = $derived(rows.filter((r) => r.empty).map((r) => r.id));
  const subOf = (row) =>
    columns
      .map((col) => row[col.key])
      .map((v) => (v && typeof v === 'object' ? (v.badge?.label ?? v.code ?? v.amount?.map((p) => `${p.value} ${p.unit}`).join(', ')) : v))
      .filter(Boolean)
      .join(' · ');

  function check(id, on) {
    checked = on ? [...new Set([...checked, id])] : checked.filter((x) => x !== id);
  }
  function toggle(id) {
    selected = selected.includes(id) ? selected.filter((x) => x !== id) : [...selected, id];
  }
</script>

{#snippet value(v, on)}
  {#if v && typeof v === 'object' && v.badge}
    <Badge tone={v.badge.tone} icon={v.badge.icon} label={v.badge.label} />
  {:else if v && typeof v === 'object' && v.amount}
    <Amount parts={v.amount} empty={!v.amount.length} class={on && '[&_b]:text-ki-auf-tinte'} />
  {:else if v && typeof v === 'object' && v.code}
    <CodeStamp code={v.code} />
  {:else}{v ?? ''}{/if}
{/snippet}

<div data-el="kiste/data-table" class={['@container min-w-0', className]}>
  <div class="@max-[36rem]:hidden">
    <Table columns={all} {rows} {caption} hover {sticky} {height} {selected} {muted}>
      {#snippet cell(row, col)}
        {@const on = selected.includes(row.id)}
        {#if col.key === 'kaestchen'}
          <Checkbox label="{row.name} {checkLabel.toLowerCase()}" checked={checked.includes(row.id)} onchange={(on) => check(row.id, on)} hideLabel />
        {:else if col.key === 'name'}
          <span class="flex min-w-0 items-center gap-3 font-medium">
            {#if selectable}
              <button
                type="button"
                aria-pressed={on}
                aria-label="{row.name} {on ? 'abwählen' : 'auswählen'}"
                onclick={() => toggle(row.id)}
                class={['ki-taste inline-grid shrink-0 cursor-pointer rounded-ki-2 [&>span]:transition-none', on ? 'ki-fokus-tinte' : 'ki-fokus hover:bg-ki-papier-tief']}
              >
                <Appearance icon={row.icon} tone={row.tone} size="kompakt" selected={on} onInk={on} dim={row.empty} />
              </button>
            {:else}
              <Appearance icon={row.icon} tone={row.tone} size="kompakt" dim={row.empty} />
            {/if}
            {#if row.href}<a href={row.href} class={['min-w-0 truncate no-underline hover:underline', on ? 'text-ki-auf-tinte' : 'text-inherit']}>{row.name}</a>{:else}<span class="min-w-0 truncate">{row.name}</span>{/if}
          </span>
        {:else}
          {@render value(row[col.key], on)}
        {/if}
      {/snippet}
    </Table>
  </div>
  <div class="@min-[36rem]:hidden">
    {#if caption}<p class="ki-etikett mb-2" aria-hidden="true">{caption}</p>{/if}
    <EntryList label={caption}>
      {#each rows as row (row.id)}
        <EntryRow
          name={row.name}
          icon={row.icon}
          tone={row.tone}
          sub={subOf(row)}
          state={selected.includes(row.id) ? 'gewaehlt' : row.empty || checked.includes(row.id) ? 'leer' : 'normal'}
          href={selectable || checkable ? undefined : row.href}
          onclick={selectable ? () => toggle(row.id) : checkable ? () => check(row.id, !checked.includes(row.id)) : undefined}
          chevron={!selectable && !checkable && !!row.href}
        />
      {/each}
    </EntryList>
  </div>
</div>
