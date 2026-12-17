<template>
  <section class="flex min-h-screen items-center justify-center px-4 py-8">
    <div class="w-full max-w-105 overflow-hidden rounded-xl bg-white shadow-md">
      <!-- Logotyp-->
      <div class="flex justify-center bg-logo px-6 py-7">
        <AppLogo />
      </div>
      <!-- Login-formuläret -->
      <form id="login-form" class="space-y-5 p-6 mt-6 sm:p-8" @submit.prevent="onSubmit()">
        <h1 class="text-heading-h1 text-center font-medium text-primary">Logga in</h1>
        <!-- Email-->
        <div>
          <label for="email" class="mb-1.5 block text-primary">E-postadress</label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="Skriv din e-post"
            autocomplete="email"
            class="w-full rounded-md border border-[#6B7280] bg-white px-3.5 py-2.5 focus:border-primary focus:outline-2 focus:outline-offset-1 focus:outline-primary"
          />
        </div>
        <!-- Lösenord-->
        <div>
          <label for="password" class="mb-1.5 block text-primary">Lösenord</label>
          <div class="relative">
            <input
              :type="showPassword ? 'text' : 'password'"
              id="password"
              name="password"
              placeholder="Skriv ditt lösenord"
              autocomplete="current-password"
              class="w-full rounded-md border border-[#6B7280] bg-white px-3.5 pr-12 py-2.5 focus:border-primary focus:outline-2 focus:outline-offset-1 focus:outline-primary"
            />
            <button
              type="button"
              class="absolute cursor-pointer top-1/2 right-2 -translate-y-1/2 p-1.5 text-primary hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary"
              :aria-pressed="showPassword"
              :aria-label="showPassword ? 'Dölj lösenord' : 'Visa lösenord'"
              @click="showPassword = !showPassword"
            >
              <EyeOff v-if="showPassword" class="size-5" aria-hidden="true" />
              <Eye v-else class="size-5" aria-hidden="true" />
            </button>
          </div>
        </div>
        <!-- Felmeddelanden-->
        <div
          id="error-field"
          class="rounded-md bg-error-bg px-4 py-3 text-sm text-error"
          role="alert"
        >
          <ul class="list-disc space-y-5 pl-5">
            <li>Testar felmeddelande</li>
          </ul>
        </div>
        <!-- Login-knappen med ikon-->
        <button
          type="submit"
          class="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-accent mt-15 px-4 py-2.5 font-medium transition hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <span>Logga in</span>
          <LogIn class="size-5 shrink-0" />
        </button>
      </form>
    </div>
  </section>
</template>

<script setup lang="ts">
import AppLogo from '../components/AppLogo.vue'
import { Eye, EyeOff, LogIn } from '@lucide/vue'
import { ref } from 'vue'

const showPassword = ref(false)

// När användaren klickar på Logga in-knappen
function onSubmit() {
  console.log('Du försökte logga in!')
}
</script>

<style scoped></style>
