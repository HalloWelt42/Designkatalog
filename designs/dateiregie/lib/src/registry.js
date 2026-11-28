// Elementverzeichnis zur Laufzeit: Gruppen aus elements/groups.json, Elemente je Gruppe aus elements/<gruppe>.json.
const files = import.meta.glob('../elements/*.json', { eager: true, import: 'default' });

const groupsFile = files['../elements/groups.json'];
export const groups = groupsFile.groups;
export const elements = groups.flatMap((group) =>
  (files[`../elements/${group.id}.json`]?.elements ?? []).map((el) => ({ ...el, group: el.group ?? group.id })),
);
export const registry = { design: groupsFile.design, groups, elements };
