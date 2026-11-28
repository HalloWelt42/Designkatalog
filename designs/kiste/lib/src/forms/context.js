// Feld und Formular teilen ihren Zustand mit den Eingaben darin: Kennung für label for, Verweis auf Hinweis oder
// Fehler (aria-describedby), Fehlerzustand und Sperre. Eine Eingabe außerhalb eines Felds nimmt ihre eigenen Werte.
import { getContext, setContext } from 'svelte';

const FIELD = Symbol('kiste-feld');
const FORM = Symbol('kiste-formular');

/** @typedef {{ readonly id: string, readonly describedby: string | undefined, readonly invalid: boolean, readonly disabled: boolean, readonly labelId: string }} FieldContext */

/** @param {FieldContext} value */
export const setField = (value) => setContext(FIELD, value);
/** @returns {FieldContext | undefined} */
export const getField = () => getContext(FIELD);

/** @param {{ readonly layout: 'side' | 'stacked' | 'inline' }} value */
export const setForm = (value) => setContext(FORM, value);
/** @returns {{ readonly layout: 'side' | 'stacked' | 'inline' } | undefined} */
export const getForm = () => getContext(FORM);
