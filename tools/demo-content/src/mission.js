// Missionskontrolle: Leitstand einer erfundenen Raumfahrtmission mit Bahnen, Telemetrie, Countdown, Protokoll.
export const mission = {
  title: 'Leitstand',
  name: 'Mission Lumen-3',
  phase: 'Transfer zur Mondbahn',
  met: 263547, // Missionszeit in Sekunden
  nextEvent: { title: 'Bahnkorrektur 2', inSecs: 5420 },
  telemetry: [
    { id: 'alt', label: 'Höhe', unit: 'km', value: 38420, min: 0, max: 400000, status: 'ok' },
    { id: 'vel', label: 'Geschwindigkeit', unit: 'km/s', value: 3.08, min: 0, max: 11, status: 'ok' },
    { id: 'fuel', label: 'Treibstoff', unit: '%', value: 61, min: 0, max: 100, status: 'ok' },
    { id: 'pwr', label: 'Leistung', unit: 'W', value: 1840, min: 0, max: 2400, status: 'ok' },
    { id: 'temp', label: 'Temperatur Bus', unit: '°C', value: 31.4, min: -20, max: 45, status: 'warn' },
    { id: 'link', label: 'Funkstrecke', unit: 'dB', value: -112, min: -140, max: -80, status: 'ok' },
  ],
  stations: [
    { id: 'gs1', name: 'Bodenstation Nord', status: 'Kontakt', elevation: 42 },
    { id: 'gs2', name: 'Bodenstation Süd', status: 'Wartet', elevation: -8 },
    { id: 'gs3', name: 'Bodenstation West', status: 'Kontakt', elevation: 17 },
  ],
  systems: [
    { name: 'Antrieb', status: 'ok' }, { name: 'Lageregelung', status: 'ok' }, { name: 'Energie', status: 'ok' },
    { name: 'Thermik', status: 'warn' }, { name: 'Funk', status: 'ok' }, { name: 'Nutzlast', status: 'standby' },
  ],
  log: [
    { met: 263100, level: 'info', text: 'Lagewechsel abgeschlossen, Sonnensegel ausgerichtet' },
    { met: 262480, level: 'warn', text: 'Temperatur Bus über Sollwert, Kühlung erhöht' },
    { met: 261900, level: 'info', text: 'Kontakt mit Bodenstation West hergestellt' },
    { met: 258300, level: 'ok', text: 'Bahnkorrektur 1 erfolgreich, Abweichung 0,2 m/s' },
    { met: 251020, level: 'info', text: 'Telemetrie auf hohe Rate umgeschaltet' },
  ],
  crew: [{ id: 'p8', role: 'Flugleitung' }, { id: 'p5', role: 'Wissenschaft' }, { id: 'p2', role: 'Bahnberechnung' }],
};

export const formatMet = (secs) => {
  const d = Math.floor(secs / 86400);
  const h = Math.floor((secs % 86400) / 3600);
  const m = Math.floor((secs % 3600) / 60);
  const s = secs % 60;
  return `T+${d}:${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
};
