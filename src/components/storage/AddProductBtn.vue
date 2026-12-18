<template>
  <button
    type="button"
    class="flex shrink-0 cursor-pointer md:self-center items-center gap-3 rounded-lg border-2 border-black bg-accent px-5 py-4 font-bold whitespace-nowrap text-primary transition hover:bg-accent/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
  >
    <Plus class="size-5 shrink-0" :stroke-width="4.5" aria-hidden="true" />
    <span>Ny produkt</span>
  </button>
</template>

<script setup lang="ts">
import { Plus } from '@lucide/vue'
</script>

<style scoped></style>
