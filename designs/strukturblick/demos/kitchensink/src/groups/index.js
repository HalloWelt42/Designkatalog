// Musteransicht je Gruppe des Elementverzeichnisses, eine Datei je Gruppe.
import Foundations from './Foundations.svelte';
import Layout from './Layout.svelte';
import Content from './Content.svelte';
import Actions from './Actions.svelte';
import Forms from './Forms.svelte';
import Navigation from './Navigation.svelte';
import Display from './Display.svelte';
import Feedback from './Feedback.svelte';
import Overlays from './Overlays.svelte';
import Sections from './Sections.svelte';
import Effects from './Effects.svelte';
import Helpers from './Helpers.svelte';

export const groupViews = {
  foundations: Foundations,
  layout: Layout,
  content: Content,
  actions: Actions,
  forms: Forms,
  navigation: Navigation,
  display: Display,
  feedback: Feedback,
  overlays: Overlays,
  sections: Sections,
  effects: Effects,
  helpers: Helpers,
};
