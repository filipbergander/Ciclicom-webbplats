<template class="bg-danger">
  <div class="text-center flex flex-col items-center justify-center mt-40">
    <SearchX :size="60" :stroke-width="2" />
    <h1 class="text-2xl md:text-4xl mt-10">404 | Sidan kunde inte hittas...</h1>
    <p class="text-lg md:text-1xl mt-5">Sidan du letar efter finns inte.</p>
    <p>
      Applikationen har sidorna <router-link to="/">Inlogg</router-link>,
      <router-link to="/lager">Lager</router-link>
    </p>
  </div>
</template>

<script setup lang="ts">
import { SearchX } from '@lucide/vue'
</script>

<style scoped>
a {
  color: rgb(124, 8, 192);
  text-decoration: none;
  text-decoration: underline;
}

a:hover {
  color: rgba(3, 5, 109, 0.815);
  transition: color 0.1s ease-in-out;
}
</style>
