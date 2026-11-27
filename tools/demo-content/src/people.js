// Erfundene Personen und Konten. Keine echten Menschen, keine Marken.
export const people = [
  { id: 'p1', name: 'Mara Lindholm', handle: 'mara.l', role: 'Redaktion', city: 'Kiel' },
  { id: 'p2', name: 'Jonas Weber', handle: 'jweber', role: 'Technik', city: 'Leipzig' },
  { id: 'p3', name: 'Elif Arslan', handle: 'elif.a', role: 'Gestaltung', city: 'Köln' },
  { id: 'p4', name: 'Tomasz Nowak', handle: 'tnowak', role: 'Fotografie', city: 'Görlitz' },
  { id: 'p5', name: 'Lena Brandt', handle: 'lenab', role: 'Wissenschaft', city: 'Freiburg' },
  { id: 'p6', name: 'Samuel Okoro', handle: 'sam.okoro', role: 'Musik', city: 'Hamburg' },
  { id: 'p7', name: 'Ida Kärcher', handle: 'ida.k', role: 'Spiele', city: 'Würzburg' },
  { id: 'p8', name: 'Ruben Faber', handle: 'rfaber', role: 'Leitstand', city: 'Bremen' },
];

export const personById = (id) => people.find((p) => p.id === id);
