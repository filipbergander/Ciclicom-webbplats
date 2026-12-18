<template>
  <!--Header-->
  <AppHeader />
  <!--Lageröversikten-->
  <main class="mx-auto max-w-7xl space-y-4 px-4 py-6 sm:px-6 lg:px-8">
    <h1 class="text-primary">Lageröversikt</h1>
    <StorageOverview />

    <div class="flex flex-col gap-4 lg:flex-row-reverse lg:items-center lg:justify-between">
      <AddProductBtn class="justify-center md:w-sm md:self-center lg:w-auto lg:self-auto" />
      <StorageFilter class="lg:flex-1" />
    </div>

    <StorageTable />
  </main>
</template>

<script setup lang="ts">
import AppHeader from '../components/AppHeader.vue'
import StorageOverview from '../components/storage/StorageOverview.vue'
import AddProductBtn from '@/components/storage/AddProductBtn.vue'
import StorageFilter from '../components/storage/StorageFilter.vue'
import StorageTable from '../components/storage/StorageTable.vue'
</script>

<style scoped></style>
