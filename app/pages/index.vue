<template>
  <div class="home-page">
    <div class="hero-section gradient-primary">
      <div class="container mx-auto px-4 py-16">
        <div class="text-center">
          <h1 class="text-4xl md:text-6xl font-bold text-white mb-4">
            Платформа роадмапов
          </h1>
          <p class="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Изучайте новые навыки с интерактивными роадмапами, отслеживайте свой прогресс и получайте сертификаты
          </p>
          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <NuxtLink
              to="/roadmaps"
              class="btn-primary"
            >
              Просмотреть роадмапы
            </NuxtLink>
            <NuxtLink
              v-if="!user"
              to="/auth"
              class="btn-secondary"
            >
              Войти
            </NuxtLink>
          </div>
        </div>
      </div>
    </div>

    <div class="features-section bg-gray-50 py-16">
      <div class="container mx-auto px-4">
        <div class="text-center mb-12">
          <h2 class="text-3xl font-bold text-gray-900 mb-4">Почему выбирают нас</h2>
          <p class="text-gray-600 max-w-2xl mx-auto">
            Наша платформа предлагает современный подход к обучению с персонализированными роадмапами
          </p>
        </div>

        <div class="grid md:grid-cols-3 gap-8">
          <div class="card">
            <div class="w-12 h-12 bg-lime-100 rounded-lg flex items-center justify-center mb-4">
              <svg class="w-6 h-6 text-lime-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
            </div>
            <h3 class="text-xl font-semibold mb-2">Структурированное обучение</h3>
            <p class="text-gray-600">Четкие роадмапы с последовательными шагами для эффективного обучения</p>
          </div>

          <div class="card">
            <div class="w-12 h-12 bg-lime-100 rounded-lg flex items-center justify-center mb-4">
              <svg class="w-6 h-6 text-lime-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path>
              </svg>
            </div>
            <h3 class="text-xl font-semibold mb-2">Отслеживание прогресса</h3>
            <p class="text-gray-600">Мониторьте свой прогресс и получайте мотивацию для достижения целей</p>
          </div>

          <div class="card">
            <div class="w-12 h-12 bg-lime-100 rounded-lg flex items-center justify-center mb-4">
              <svg class="w-6 h-6 text-lime-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
              </svg>
            </div>
            <h3 class="text-xl font-semibold mb-2">Интерактивные тесты</h3>
            <p class="text-gray-600">Проверяйте свои знания с помощью встроенных тестов и вопросов</p>
          </div>
        </div>
      </div>
    </div>

    <div class="cta-section gradient-primary py-16">
      <div class="container mx-auto px-4 text-center">
        <h2 class="text-3xl font-bold text-white mb-4">Готовы начать обучение?</h2>
        <p class="text-white/80 mb-8 max-w-2xl mx-auto">
          Присоединяйтесь к тысячам студентов, которые уже улучшают свои навыки с нашей платформой
        </p>
        <NuxtLink
          to="/roadmaps"
          class="btn-primary"
        >
          Начать обучение
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const user = ref(null)

onMounted(async () => {
  // TODO: Check if user is logged in
})

definePageMeta({
  title: 'Главная - Платформа роадмапов',
})
</script>

<style scoped>
.hero-section {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.features-section {
  background-color: #f9fafb;
}

.cta-section {
  background-color: #2563eb;
}
</style>
