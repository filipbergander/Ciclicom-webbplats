<template>
  <section aria-labelledby="storage-table-heading">
    <!--Rubrik för tabellen-->
    <h2 id="storage-table-heading" class="mb-2">Produkter</h2>
    <div class="overflow-x-auto rounded-xl border border-mint bg-white">
      <table class="w-full border-collapse text-left">
        <!-- Tabellens rubriker -->
        <thead class="border-b border-mint bg-mint text-sm font-semibold text-primary">
          <tr>
            <th scope="col" class="py-2.5 pr-1.5 pl-3 align-middle md:px-4 md:py-3">Produkt</th>
            <th scope="col" class="hidden px-4 py-3 align-middle md:table-cell">Kategori</th>
            <th scope="col" class="hidden px-4 py-3 align-middle md:table-cell">Plats</th>
            <th
              scope="col"
              class="w-px px-1.5 py-2.5 text-center align-middle whitespace-nowrap md:px-4 md:py-3"
            >
              Saldo
            </th>
            <th
              scope="col"
              class="w-px py-2.5 pr-1.5 pl-1 text-center align-middle whitespace-nowrap md:px-4 md:py-3"
            >
              <span class="md:not-sr-only">Åtgärder</span>
            </th>
          </tr>
        </thead>
        <!--Tabellens rader och innehåll-->
        <tbody class="divide-y divide-gray-200">
          <tr class="transition hover:bg-surface/60">
            <!-- Produktnamnet går att klicka på för att öppna kort med mer info om produkten -->
            <th
              scope="row"
              class="py-2.5 pr-1.5 pl-3 text-left align-middle font-normal md:px-4 md:py-3"
            >
              <button
                type="button"
                class="group flex w-full cursor-pointer flex-col items-start rounded py-1 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <!--Produktnamnet-->
                <span
                  class="text-sm leading-snug font-semibold wrap-break-word text-primary underline-offset-2 group-hover:underline md:text-base"
                >
                  Shimano 11-delad kedja
                </span>
                <!--Artikelnumret-->
                <span class="text-xs leading-snug text-secondary md:text-sm">KD-1104</span>

                <!-- I mobilläge visar kategori och plats med tillhörande ikoner under produktnamnet -->
                <span
                  class="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-xs leading-tight text-secondary md:hidden"
                >
                  <!--Kategori för produkten-->
                  <span class="inline-flex items-center gap-1">
                    <Tag class="size-3 shrink-0" aria-hidden="true" />
                    <span class="sr-only">Kategori: </span>
                    <span>Drivlina</span>
                  </span>
                  <!-- Lagerplatsen för produkten -->
                  <span class="inline-flex items-center gap-1">
                    <MapPin class="size-3 shrink-0" aria-hidden="true" />
                    <span class="sr-only">Plats: </span>
                    <span>A-12</span>
                  </span>
                </span>
              </button>
            </th>
            <!-- Visar enbart som en egen cell på desktop-->
            <td class="hidden px-4 py-3 align-middle text-sm text-primary md:table-cell">
              Drivlina
            </td>
            <td class="hidden px-4 py-3 align-middle text-sm text-primary md:table-cell">A-12</td>
            <!-- Går att öka/minska saldot genom knapparna minus och plus -->
            <td
              class="w-px px-1.5 py-2.5 text-center align-middle whitespace-nowrap max-[350px]:px-1 md:px-4 md:py-3"
            >
              <div
                class="inline-flex items-center gap-1 rounded-lg bg-yellow py-1 text-sm font-semibold text-primary tabular-nums max-[350px]:gap-0.5 md:gap-1.5 md:text-base"
              >
                <!-- Minus-knapp med ikon -->
                <button
                  type="button"
                  aria-label="Minska saldo för Shimano 11-delad kedja"
                  class="inline-flex h-10 w-9 cursor-pointer items-center justify-center rounded-md transition hover:bg-primary/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-35 md:size-11"
                >
                  <Minus class="size-7" :stroke-width="2.5" aria-hidden="true" />
                </button>
                <!-- Antal st i produktsaldo -->
                <span class="stock-amount min-w- text-center whitespace-nowrap md:min-w-20">
                  24<span class="ml-0.5 text-xs font-medium md:ml-1 md:text-sm">st</span>
                  <span class="sr-only">(i lager)</span>
                </span>

                <!-- Plus-knapp med ikon -->
                <button
                  type="button"
                  aria-label="Öka saldo för Shimano 11-delad kedja"
                  class="inline-flex h-10 w-9 cursor-pointer items-center justify-center rounded-md transition hover:bg-primary/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-35 md:size-11"
                >
                  <Plus class="size-7" :stroke-width="2.5" aria-hidden="true" />
                </button>
              </div>
            </td>

            <!-- Åtgärderna, enbart tre prickar på mobil. Desktop -> penna och papperskorg -->
            <td
              class="edit-product-dots w-px py-2.5 pr-2 pl-5 text-right align-middle whitespace-nowrap md:px-4 md:py-3"
            >
              <div class="flex justify-end gap-3">
                <!-- På mobil för att öppna produktkortet och åtgärder, eftersom lagerarbetarna har telefoner -->
                <button
                  type="button"
                  aria-label="Fler åtgärder för Shimano 11-delad kedja"
                  title="Fler åtgärder"
                  class="inline-flex h-10 w-8 cursor-pointer items-center justify-center rounded-md text-primary transition hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary md:hidden"
                >
                  <!-- Ikon för tre prickar -->
                  <EllipsisVertical class="size-8" aria-hidden="true" />
                </button>

                <!-- På desktop för att öppna produktkortet och åtgärder -->
                <button
                  type="button"
                  aria-label="Visa och redigera Shimano 11-delad kedja"
                  title="Visa / redigera"
                  class="hidden size-11 cursor-pointer items-center justify-center rounded-md text-primary transition hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary md:inline-flex"
                >
                  <!-- Redigeringspenna som ikon -->
                  <Pencil class="size-7" aria-hidden="true" />
                </button>

                <!-- Ta bort en produkt -->
                <button
                  type="button"
                  aria-label="Ta bort Shimano 11-delad kedja"
                  title="Ta bort"
                  class="hidden size-11 cursor-pointer items-center justify-center rounded-md text-text-error transition hover:bg-error-bg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary md:inline-flex"
                >
                  <!-- Papperskorg som ikon -->
                  <Trash2 class="size-7" aria-hidden="true" />
                </button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>

<script setup lang="ts">
import { EllipsisVertical, MapPin, Minus, Pencil, Plus, Tag, Trash2 } from '@lucide/vue'

// Visar olika färger på lagersaldot beroende på antal stycken i lager
function getStockStatus(stock: number): object {
  // 0st i lager så visas röd
  if (stock === 0) {
    return {
      label: 'Slut i lager',
      className: 'bg-error-bg text-text-error',
    }
  }
  // Mellan 1-4 visas gul färg
  else if (stock < 5 && stock > 0) {
    return {
      label: 'Lågt saldo',
      className: 'bg-[#facc15] text-text-warning',
    }
  }
  // Annars allt ovanför 4 visas grön färg
  else {
    return {
      label: 'I lager',
      className: 'bg-mint text-primary',
    }
  }
}
</script>
<style scoped></style>
