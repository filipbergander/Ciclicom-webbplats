<template>
  <!--Header-->
  <AppHeader />
  <!--Lageröversikten-->
  <main class="mx-auto max-w-7xl space-y-4 px-4 py-6 sm:px-6 lg:px-8">
    <h1 id="text-primary">Lageröversikt</h1>
    <StorageOverview />
  </main>
</template>

<script setup lang="ts">
import AppHeader from '../components/AppHeader.vue'
import StorageOverview from '../components/storage/StorageOverview.vue'
</script>

<style scoped></style>
