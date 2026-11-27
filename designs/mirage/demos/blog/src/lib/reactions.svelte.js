// Reaktionen dieser Sitzung (Gefällt mir, Folgen). Bleiben beim Wechsel der Ansicht erhalten, werden nirgends gesendet.
export const reactions = $state({
  liked: /** @type {Record<string, boolean>} */ ({}),
  following: /** @type {Record<string, boolean>} */ ({}),
});
