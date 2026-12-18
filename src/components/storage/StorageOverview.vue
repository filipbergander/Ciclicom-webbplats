<template>
  <section aria-labelledby="storage-statss-heading">
    <h2 id="storage-stats-heading" class="sr-only">Lagerstatsus</h2>
    <dl class="stats-grid">
      <!--Antal cykelprodukter totalt-->
      <div class="stats-card">
        <!--Text och ikon-->
        <dt class="stats-label text-text-size-secondary text-primary">
          <span class="stats-icon bg-surface text-primary" aria-hidden="true">
            <Package class="size-5" />
          </span>
          Produkter totalt
        </dt>
        <!--Etikett-->
        <dd class="stats-value text-text-heading-h1 text-primary lg:text-3xl">
          5<span class="stats-unit">st</span>
        </dd>
      </div>
      <!--Lågt saldo för cykelprodukter-->
      <div class="stats-card">
        <!--Text och ikon-->
        <dt class="stats-label text-text-size-secondary text-primary">
          <span class="stats-icon bg-[#FEF3C7] text-text-warning" aria-hidden="true">
            <TriangleAlert class="size-5" />
          </span>
          Lågt saldo
        </dt>
        <!--Etikett-->
        <dd class="stats-value text-text-heading-h1 text-text-warning lg:text-3xl">
          2<span class="stats-unit">st</span>
        </dd>
      </div>
      <!--Slut i lager för cykelprodukter-->
      <div class="stats-card">
        <!--Text och ikon-->
        <dt class="stats-label text-text-size-secondary text-primary">
          <span class="stats-icon bg-error-bg text-text-error" aria-hidden="true">
            <PackageX class="size-5" />
          </span>
          Slut i lager
        </dt>
        <!--Etikett-->
        <dd class="stats-value text-text-heading-h1 text-text-error lg:text-3xl">
          1<span class="stats-unit">st</span>
        </dd>
      </div>
    </dl>
  </section>
</template>

<script setup lang="ts">
import { Package, PackageX, TriangleAlert } from '@lucide/vue'
</script>

<style scoped>
/* En rad på korten */
.stats-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.5rem;
}

/* På mobiler blir ikonen centrerad överst och texten under */
.stats-card {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  padding: 0.75rem;
  border: 1px solid var(--color-mint);
  border-radius: 0.75rem;
  background-color: #ffffff;
  text-align: center;
}
/* Etiketten */
.stats-label {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  font-weight: 500;
}
/* Ikon */
.stats-icon {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: 2.75rem;
  height: 2.75rem;
  border-radius: 0.5rem;
}
/* Värdet */
.stats-value {
  line-height: 1.25;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}

.stats-unit {
  margin-left: 0.25rem;
  font-size: 1rem;
  font-weight: 500;
}

/* Ikonen i det övre vänstra hörnet på desktop */
@media (min-width: 1024px) {
  .stats-grid {
    gap: 1rem;
  }

  .stats-card {
    align-items: flex-start;
    justify-content: flex-start;
    gap: 0.125rem;
    padding: 1rem 1rem 1rem 4.75rem;
    text-align: left;
  }

  .stats-label {
    display: block;
  }

  .stats-icon {
    position: absolute;
    top: 1rem;
    left: 1rem;
  }
}
</style>
