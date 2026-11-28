<script>
  // kiste/mission-console - Leitstand als Nachtfläche des Scanners (Vorgabe 5.7), in beiden Themen dunkel: links die
  // Missionszeit groß in der Titelschrift mit Tabellenziffern, der Abschnitt und der Countdown zum nächsten Ereignis
  // (abgebrochen in Ochsenblut); rechts die Wahlreihe Start, Flug, Landung und die Schritte des gewählten Abschnitts.
  // Darunter die Leuchten je System. Breit zwei Spalten, schmal untereinander (Container-Abfrage); die Schritte stehen schmal senkrecht.
  import { Surface, Segmented, Stepper, StatusLight, Icon, Badge, EYEBROW } from '@designkatalog/kiste';
  import { mission } from '@designkatalog/demo-content';
  import { ctrl, nextEvent, remaining, countdown, formatMet, stationStates } from '../lib/control.svelte.js';
  import { phases } from '../data.js';
  import Systems from './Systems.svelte';

  const phase = $derived(phases.find((p) => p.id === ctrl.mode) ?? phases[1]);
  const current = $derived(phase.state === 'erledigt' ? phase.steps.length : phase.state === 'offen' ? -1 : (phase.current ?? 0));
  const next = $derived(nextEvent());
  const burn = $derived(ctrl.events.find((e) => e.id === 'e1'));
  const link = $derived(stationStates().find((s) => s.id === ctrl.primary));
  const modes = phases.map((p) => ({ value: p.id, label: p.label, icon: p.icon }));

  // Schritte waagrecht nur, wenn je Schritt genug Breite bleibt (in rem, damit große Schrift mitzählt)
  let stepsWidth = $state(0);
  const rem = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
  const vertical = $derived(stepsWidth > 0 && stepsWidth / rem() < phase.steps.length * 5.2);
</script>

<Surface recipe="nacht" class="ki-dunkel p-4">
  <section data-el="kiste/mission-console" aria-label="Leitstand" class="@container grid gap-5">
    <div class="grid gap-5 @[44rem]:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
      <div class="grid content-start gap-3">
        <p class={[EYEBROW, 'text-ki-auf-nacht-leise']}>Missionszeit · {mission.name}</p>
        <p class="ki-titelschrift ki-zahl text-ki-zahl leading-none whitespace-nowrap text-ki-auf-nacht" aria-live="off">{formatMet(ctrl.met)}</p>
        <p class="flex flex-wrap items-center gap-x-3 gap-y-1 text-ki-klein text-ki-auf-nacht-leise">
          <span class="inline-flex items-center gap-1.5"><Icon name="satellite" />{mission.phase}</span>
          {#if link}
            <StatusLight state={link.contact ? 'verbunden' : 'getrennt'}>Kontakt über {link.name}</StatusLight>
          {/if}
        </p>
        <div class="grid gap-1 rounded-ki-2 border border-ki-nacht-linie bg-ki-nacht-weich px-3 py-2">
          {#if next}
            <span class="text-ki-klein text-ki-auf-nacht-leise">Nächstes Ereignis: <strong class="font-semibold text-ki-auf-nacht">{next.title}</strong></span>
            <span class="ki-zahl font-ki-code text-ki-gross font-semibold whitespace-nowrap text-ki-messing">{countdown(remaining(next))}</span>
          {:else}
            <span class="text-ki-klein text-ki-auf-nacht-leise">Kein Ereignis geplant</span>
          {/if}
          {#if burn?.cancelled}
            <Badge tone="gefahr" icon="ban">Bahnkorrektur 2 abgebrochen</Badge>
          {/if}
        </div>
      </div>
      <div class="grid content-start gap-3" bind:clientWidth={stepsWidth}>
        <Segmented options={modes} bind:value={ctrl.mode} label="Flugabschnitt" role="tablist" full />
        <Stepper steps={phase.steps} {current} orientation={vertical ? 'vertical' : 'horizontal'} label="Schritte im Abschnitt {phase.label}" />
        {#if phase.state === 'offen'}
          <p class="flex items-center gap-2 text-ki-klein text-ki-auf-nacht-leise"><Icon name="hourglass-half" />Beginnt nach der Ankunft in der Mondbahn.</p>
        {:else if phase.state === 'erledigt'}
          <p class="flex items-center gap-2 text-ki-klein text-ki-auf-nacht-leise"><Icon name="check" class="text-ki-gut" />Alle Schritte erledigt.</p>
        {/if}
      </div>
    </div>
    <Systems />
  </section>
</Surface>
