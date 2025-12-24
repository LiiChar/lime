<template>
  <header class="bg-white shadow-sm border-b border-gray-200">
    <div class="container mx-auto px-4">
      <div class="flex justify-between items-center h-16">
        <!-- Logo -->
        <NuxtLink to="/" class="flex items-center space-x-2">
          <div class="w-8 h-8 bg-lime-500 rounded-lg flex items-center justify-center">
            <svg class="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path>
            </svg>
          </div>
          <span class="text-xl font-bold text-gray-900">LimeRoadmaps</span>
        </NuxtLink>

        <!-- Navigation -->
        <nav class="hidden md:flex items-center space-x-8">
          <NuxtLink
            to="/"
            class="text-gray-700 hover:text-lime-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
            :class="{ 'text-lime-600 bg-lime-50': $route.path === '/' }"
          >
            Главная
          </NuxtLink>
          <NuxtLink
            to="/roadmaps"
            class="text-gray-700 hover:text-lime-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
            :class="{ 'text-lime-600 bg-lime-50': $route.path === '/roadmaps' }"
          >
            Роадмапы
          </NuxtLink>
          <NuxtLink
            to="/about"
            class="text-gray-700 hover:text-lime-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
            :class="{ 'text-lime-600 bg-lime-50': $route.path === '/about' }"
          >
            О нас
          </NuxtLink>
        </nav>

        <!-- User Menu -->
        <div class="flex items-center space-x-4">
          <div v-if="user" class="flex items-center space-x-2">
            <div class="w-8 h-8 bg-lime-100 rounded-full flex items-center justify-center">
              <span class="text-sm font-medium text-lime-700">
                {{ user.firstName?.[0] || user.username?.[0] || 'U' }}
              </span>
            </div>
            <span class="text-sm font-medium text-gray-700 hidden sm:block">{{ user.firstName || user.username }}</span>
            <button
              @click="logout"
              class="text-gray-500 hover:text-gray-700 p-1 rounded-md hover:bg-gray-100 transition-colors"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path>
              </svg>
            </button>
          </div>
          <div v-else class="flex items-center space-x-2">
            <NuxtLink
              to="/auth/login"
              class="text-gray-700 hover:text-lime-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
            >
              Войти
            </NuxtLink>
            <NuxtLink
              to="/auth/register"
              class="btn-primary text-sm"
            >
              Регистрация
            </NuxtLink>
          </div>

          <!-- Mobile menu button -->
          <button
            @click="toggleMobileMenu"
            class="md:hidden text-gray-500 hover:text-gray-700 p-2 rounded-md hover:bg-gray-100 transition-colors"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path v-if="!isMobileMenuOpen" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
              <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
          </button>
        </div>
      </div>

      <!-- Mobile Navigation -->
      <div v-if="isMobileMenuOpen" class="md:hidden border-t border-gray-200 py-4">
        <nav class="flex flex-col space-y-2">
          <NuxtLink
            to="/"
            class="text-gray-700 hover:text-lime-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
            @click="closeMobileMenu"
          >
            Главная
          </NuxtLink>
          <NuxtLink
            to="/roadmaps"
            class="text-gray-700 hover:text-lime-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
            @click="closeMobileMenu"
          >
            Роадмапы
          </NuxtLink>
          <NuxtLink
            to="/about"
            class="text-gray-700 hover:text-lime-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
            @click="closeMobileMenu"
          >
            О нас
          </NuxtLink>
        </nav>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import type { User } from '~/types/info'

const user = ref<User | null>(null) // TODO: Get from auth store/context
const isMobileMenuOpen = ref(false)

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}

const closeMobileMenu = () => {
  isMobileMenuOpen.value = false
}

const logout = () => {
  // TODO: Implement logout
  console.log('Logout')
}
</script>
