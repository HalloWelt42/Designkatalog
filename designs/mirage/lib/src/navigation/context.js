// Verbindung zwischen Kopfleiste und Menü-Glasblatt: Die Kopfleiste stellt Zustand und Bezugselemente bereit,
// das Menü liest sie, ohne dass der Aufrufer etwas verdrahten muss.
import { getContext, setContext } from 'svelte';

const KEY = Symbol('mirage-navbar');

/**
 * @typedef {{ id: string, isOpen: () => boolean, setOpen: (open: boolean) => void, nav: () => HTMLElement | undefined, trigger: () => HTMLElement | undefined }} NavbarContext
 */

/** @param {NavbarContext} context */
export const setNavbarContext = (context) => setContext(KEY, context);

/** @returns {NavbarContext | undefined} */
export const getNavbarContext = () => getContext(KEY);

/** Ereignis, damit immer nur ein Nav-Dropdown offen ist */
export const DROPDOWN_OPEN_EVENT = 'mirage:nav-dropdown:open';
