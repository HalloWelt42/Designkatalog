<script>
  import catalog from 'virtual:catalog';
  import { BASIS } from './adressen.js';
</script>

<footer class="wrap foot">
  <span>Designkatalog {catalog.version} · © 2025-2026 HalloWelt42, alle Designs</span>
  <a href="{BASIS}catalog.json"><i class="fa-solid fa-code" aria-hidden="true"></i> catalog.json</a>
</footer>

<style>
  .foot {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 0.5rem;
    margin-top: 3rem;
    padding: 1.25rem 0 2.5rem;
    border-top: 1px solid var(--line);
    color: var(--muted);
  }
</style>
