<template>
  <!--Header med logo, navigeringsmeny och logga ut knapp-->
  <header class="bg-logo">
    <div
      class="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-4 gap-y-3 px-4 py-3 sm:px-6 lg:flex-nowrap lg:px-8"
    >
      <!-- Logotypen till vänster -->
      <RouterLink to="/" class="flex shrink-0 items-center gap-2">
        <AppLogo class="h-12 w-auto lg:h-16" />
      </RouterLink>

      <!-- Navigeringslänkar (rad 2 på mobil, i mitten på desktop) -->
      <nav aria-label="Huvudmeny" class="order-3 w-full lg:order-0 lg:w-auto">
        <ul class="flex justify-center gap-2 sm:gap-5 md:gap-10 lg:justify-start lg:gap-4">
          <li>
            <RouterLink to="/" class="nav-link">
              Lager
              <Package class="size-4 shrink-0 lg:size-5" aria-hidden="true" />
            </RouterLink>
          </li>
          <li>
            <RouterLink to="/kategorier" class="nav-link">
              Kategorier
              <LayoutGrid class="size-4 shrink-0 lg:size-5" aria-hidden="true" />
            </RouterLink>
          </li>
          <li>
            <RouterLink to="/anvandare" class="nav-link">
              Användare
              <User class="size-4 shrink-0 lg:size-5" aria-hidden="true" />
            </RouterLink>
          </li>
        </ul>
      </nav>
      <!-- Rollnamn och logga ut knapp med ikoner-->
      <div
        class="logout-area flex shrink-0 flex-row-reverse items-center gap-4 sm:gap-6 lg:grid lg:justify-items-start lg:gap-2"
      >
        <button
          type="button"
          title="Logga ut"
          class="logout-btn whitespace-normal cursor-pointer rounded-md bg-transparent"
        >
          <!--Logga ut texten syns bara på desktop, annars ikon-->
          <span class="sr-only lg:not-sr-only">Logga ut</span>
          <LogOut class="size-8 lg:size-6 shrink-0" aria-hidden="true" />
        </button>
        <!--Titel för rollen-->
        <p
          class="flex items-center gap-1.5 text-sm text-white"
          :title="roleConfig[currentRole].title"
        >
          <!--Screen-reader only på inloggad som-->
          <span class="sr-only">Inloggad som </span>
          <!--Rollikon och namn-->
          <component :is="roleConfig[currentRole].icon" class="size-4 shrink-0" />
          <span>{{ roleConfig[currentRole].label }}</span>
        </p>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
// Hämtar in komponenter och typer från vue
import { ref, type Component } from 'vue'
import { RouterLink } from 'vue-router'
import AppLogo from '@/components/AppLogo.vue'

// Hämtar in ikoner från lucide
import {
  User,
  LayoutGrid,
  LogOut,
  ShieldUser,
  Package,
  BriefcaseBusiness,
  Warehouse,
} from '@lucide/vue'

// Definierar rollerna för en användare i systemet
type UserRole = 'Admin' | 'Lager' | 'Kontor'

// Rollerna samt ikoner som ska visas under logga ut knappen i headern
const roleConfig: Record<UserRole, { label: string; icon: Component; title: string }> = {
  Admin: { label: 'Admin', icon: ShieldUser, title: 'Administratör' },
  Lager: { label: 'Lager', icon: Warehouse, title: 'Lagerpersonal' },
  Kontor: { label: 'Kontor', icon: BriefcaseBusiness, title: 'Kontorspersonal' },
}

// Startvärde enbart för att se att det fungerar till en början
const currentRole = ref<UserRole>('Lager')
</script>

<style scoped>
/* Navigeringslänkar */
.nav-link {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 1rem;
  border: 2px solid var(--color-border);
  border-radius: 12px;
  color: var(--color-white);
  font-weight: bold;
  white-space: nowrap;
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

/* Knappen för logga ut */
.logout-btn {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0;
  color: var(--color-white);
  font-weight: bold;
  white-space: nowrap;
  transition: color 0.15s ease-in-out;
}
/* Hover-effekt */
.logout-btn:hover {
  color: #ffffffb4;
  text-decoration: underline;
}

.nav-link:focus-visible,
.logout-btn:focus-visible {
  outline: 2px solid var(--color-white);
  outline-offset: 2px;
}

@media (max-width: 1023px) {
  .nav-link {
    gap: 0.375rem;
    padding: 0.75rem 1.5rem;
    font-size: 0.875rem;
  }

  .logout-btn {
    padding: 0.375rem;
  }
}
@media (max-width: 420px) {
  .nav-link {
    gap: 0.25rem;
    padding: 1em 1rem;
    font-size: 0.75rem;
  }
}

@media (max-width: 375px) {
  .nav-link {
    padding: 0.75rem;
  }
}

@media (max-width: 320px) {
  /* Navigeringslänkarnas namn med ikon i en kolumn */
  .nav-link {
    flex-wrap: wrap;
    flex-direction: column;
    gap: 0.15rem;
    padding: 0.5rem;
  }
  /* Lägger roll och logga ut i en kolumn */
  .logout-area {
    flex-direction: column;
    justify-content: center;
    margin: 0 auto;
    gap: 0.25rem;
  }
  /*Navigeringslänkarna lägger sig automatiskt på flera rader när utrymmet minskas*/
  nav ul {
    flex-wrap: wrap;
  }
}
</style>
