import { mount } from 'svelte';
import '../katalog.css';
import Viewer from './Viewer.svelte';

mount(Viewer, { target: document.getElementById('app') });
