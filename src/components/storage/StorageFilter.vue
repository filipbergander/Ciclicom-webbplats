<template>
  <!--Filtrering av cykelprodukter med inputs-->
  <section aria-labelledby="storage-filter-heading">
    <h2 id="storage-filter-heading " class="mb-2">Filtrera produkter</h2>
    <div
      class="grid grid-cols-1 gap-4 rounded-xl border border-mint bg-white p-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-3"
    >
      <!--Input för sök av produktnamn eller artikelnummer-->
      <div class="sm:col-span-2">
        <!--Visar inte label, bara för screan-reader  -->
        <label for="search-products" class="sr-only">Sök produkt eller artikelnummer</label>
        <div class="relative">
          <!--Sökikon till vänster om placeholder-texten-->
          <Search
            class="pointer-events-none absolute top-1/2 left-3.5 size-5 -translate-y-1/2 text-secondary"
            aria-hidden="true"
          />
          <input
            id="search-products"
            type="search"
            placeholder="Sök produktnamn eller artikelnummer..."
            class="filter-control search-input"
          />
        </div>
      </div>
      <!--Select för filtrering på kategori-->
      <div>
        <!--Visar inte label, bara för screan-reader  -->
        <label for="filter-category" class="sr-only">Filtrera på kategori</label>
        <select id="filter-category" class="filter-control">
          <option>Alla kategorier</option>
        </select>
      </div>
      <!--Select för filtrering på status-->
      <div>
        <!--Visar inte label, bara för screan-reader  -->
        <label for="filter-status" class="sr-only">Filtrera på lagerstatus</label>
        <select id="filter-status" class="filter-control">
          <option>Alla statusar</option>
          <option>I lager</option>
          <option>Lågt saldo</option>
          <option>Slut i lager</option>
        </select>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
// Hämtar in ikon
import { Search } from '@lucide/vue'
</script>

<style scoped>
/* Större klickytor för filtrering i mobilläge */
.filter-control {
  width: 100%;
  min-height: 3.25rem;
  padding-block: 0.75rem;
  padding-inline: 0.75rem;
  border: 1px solid var(--color-secondary);
  border-radius: 0.375rem;
  background-color: #ffffff;
  color: var(--color-primary);
}

.filter-control.search-input {
  padding-left: 2.75rem;
}
/* Fokuseffekt på respektive input/select fält */
.filter-control:focus-visible {
  border-color: var(--color-primary);
  outline: 2px solid var(--color-primary);
  outline-offset: 1px;
}
option {
  padding: 1rem 1.5rem;
}

/* Mindre höjd för klickytorna för filtrering på surfplatta och desktop */
@media (min-width: 768px) {
  .filter-control {
    min-height: 2.75rem;
    padding-block: 0.5rem;
  }
}
</style>
