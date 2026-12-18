<template>
  <header class="bg-logo">
    <div
      class="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8"
    >
      <RouterLink to="/" class="flex items-center gap-2">
        <AppLogo />
      </RouterLink>
      <nav aria-label="Huvudmeny">
        <ul class="flex gap-4">
          <li>
            <RouterLink to="/" class="nav-link">
              Lager
              <Package class="size-5 shrink-0" aria-hidden="true" />
            </RouterLink>
          </li>
          <li>
            <RouterLink to="/kategorier" class="nav-link"
              >Kategorier <LayoutGrid class="size-5 shrink-0" aria-hidden="true"
            /></RouterLink>
          </li>
          <li>
            <RouterLink to="/anvandare" class="nav-link"
              >Användare <User class="size-5 shrink-0" aria-hidden="true" />
            </RouterLink>
          </li>
        </ul>
      </nav>
      <div>
        <button
          class="flex items-center cursor-pointer gap-4 bg-primary text-white font-bold focus:outline-none focus:ring-2 focus:ring-white"
        >
          <span>Logga ut</span>
          <LogOut class="size-5 shrink-0" aria-hidden="true" />
        </button>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router'
import AppLogo from '@/components/AppLogo.vue'
import { User, Package, LayoutGrid, LogOut } from '@lucide/vue'
</script>

<style scoped>
.nav-link,
button {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 1rem;
  border: 2px solid var(--color-border);
  border-radius: 12px;
  color: var(--color-white);
  font-weight: bold;
  transition: all 0.15s ease-in-out;
}

.nav-link:hover {
  background-color: var(--color-white);
  color: var(--color-primary);
}

.nav-link.router-link-exact-active {
  border-color: var(--color-white);
  text-decoration: underline;
}
.nav-link:focus-visible {
  outline: 2px solid var(--color-white);
  outline-offset: 2px;
}
button {
  border: none;
}
button:hover {
  color: #ffffffb4;
  text-decoration: underline;
}
</style>
