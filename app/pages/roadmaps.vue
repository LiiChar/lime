<template>
  <div class="roadmaps-page">
    <!-- Hero Section -->
    <div class="bg-gradient-to-r from-lime-600 to-lime-700 text-white py-16">
      <div class="container mx-auto px-4 text-center">
        <h1 class="text-4xl md:text-6xl font-bold mb-4">Роадмапы</h1>
        <p class="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
          Выберите роадмап для изучения и отслеживайте свой прогресс
        </p>
      </div>
    </div>

    <div class="container mx-auto px-4 py-8">
      <!-- Search and Filters -->
      <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-8">
        <div class="flex flex-col md:flex-row gap-4">
          <!-- Search -->
          <div class="flex-1">
            <div class="relative">
              <svg class="absolute left-3 top-3 h-4 w-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
              </svg>
              <input
                v-model="searchQuery"
                type="text"
                placeholder="Поиск роадмапов..."
                class="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-lime-500 focus:border-transparent"
              >
            </div>
          </div>

          <!-- Filters -->
          <div class="flex gap-4">
            <select
              v-model="selectedCategory"
              class="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-lime-500"
            >
              <option value="">Все категории</option>
              <option value="Web Development">Веб-разработка</option>
              <option value="Data Science">Data Science</option>
              <option value="Mobile Development">Мобильная разработка</option>
              <option value="DevOps">DevOps</option>
              <option value="Design">Дизайн</option>
              <option value="Marketing">Маркетинг</option>
            </select>

            <select
              v-model="selectedDifficulty"
              class="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-lime-500"
            >
              <option value="">Все уровни</option>
              <option value="beginner">Начинающий</option>
              <option value="intermediate">Средний</option>
              <option value="advanced">Продвинутый</option>
            </select>

            <button
              @click="clearFilters"
              class="px-4 py-2 text-gray-600 hover:text-gray-800 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Сбросить
            </button>
          </div>
        </div>
      </div>

      <!-- Loading State -->
      <div v-if="loading" class="text-center py-12">
        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-lime-600 mx-auto"></div>
        <p class="text-gray-600 mt-4">Загрузка роадмапов...</p>
      </div>

      <!-- Empty State -->
      <div v-else-if="filteredRoadmaps.length === 0" class="text-center py-12">
        <svg class="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path>
        </svg>
        <h3 class="mt-2 text-sm font-medium text-gray-900">Роадмапы не найдены</h3>
        <p class="mt-1 text-sm text-gray-500">Попробуйте изменить критерии поиска</p>
      </div>

      <!-- Roadmaps Grid -->
      <div v-else class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div
          v-for="roadmap in filteredRoadmaps"
          :key="roadmap.id"
          class="roadmap-card bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg transition-all duration-200 cursor-pointer"
          @click="$router.push(`/course/${roadmap.id}`)"
        >
          <div class="p-6">
            <!-- Header -->
            <div class="flex justify-between items-start mb-3">
              <h3 class="text-xl font-semibold text-gray-900 hover:text-lime-600 transition-colors">
                {{ roadmap.title }}
              </h3>
              <span
                :class="[
                  'px-2 py-1 text-xs rounded-full font-medium',
                  getDifficultyColor(roadmap.difficulty)
                ]"
              >
                {{ getDifficultyLabel(roadmap.difficulty) }}
              </span>
            </div>

            <!-- Description -->
            <p class="text-gray-600 mb-4 line-clamp-3">{{ roadmap.description }}</p>

            <!-- Meta Info -->
            <div class="flex items-center justify-between mb-4 text-sm text-gray-500">
              <div class="flex items-center space-x-4">
                <span class="flex items-center">
                  <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                  </svg>
                  {{ roadmap.estimatedDuration }} недель
                </span>
                <span class="px-2 py-1 bg-gray-100 rounded text-xs">{{ roadmap.category }}</span>
              </div>
            </div>

            <!-- Tags -->
            <div v-if="roadmap.tags" class="flex flex-wrap gap-1 mb-4">
              <span
                v-for="tag in JSON.parse(roadmap.tags)"
                :key="tag"
                class="px-2 py-1 bg-lime-50 text-lime-700 text-xs rounded-full"
              >
                {{ tag }}
              </span>
            </div>

            <!-- Action Button -->
            <button
              class="w-full bg-lime-600 hover:bg-lime-700 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center justify-center"
              @click.stop="$router.push(`/course/${roadmap.id}`)"
            >
              <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
              </svg>
              Начать изучение
            </button>
          </div>
        </div>
      </div>

      <!-- Load More -->
      <div v-if="!loading && filteredRoadmaps.length >= 12" class="text-center mt-8">
        <button
          class="btn-secondary"
          @click="loadMore"
        >
          Загрузить еще
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Roadmap } from '~/types/info'

const roadmaps = ref<Roadmap[]>([])
const loading = ref(true)
const searchQuery = ref('')
const selectedCategory = ref('')
const selectedDifficulty = ref('')
const currentPage = ref(1)
const pageSize = ref(12)

const filteredRoadmaps = computed(() => {
  let filtered = roadmaps.value

  // Search filter
  if (searchQuery.value) {
    filtered = filtered.filter(roadmap =>
      roadmap.title.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      roadmap.description.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      (roadmap.tags && JSON.parse(roadmap.tags).some((tag: string) =>
        tag.toLowerCase().includes(searchQuery.value.toLowerCase())
      ))
    )
  }

  // Category filter
  if (selectedCategory.value) {
    filtered = filtered.filter(roadmap => roadmap.category === selectedCategory.value)
  }

  // Difficulty filter
  if (selectedDifficulty.value) {
    filtered = filtered.filter(roadmap => roadmap.difficulty === selectedDifficulty.value)
  }

  return filtered
})

const getDifficultyLabel = (difficulty: string) => {
  const labels = {
    beginner: 'Начинающий',
    intermediate: 'Средний',
    advanced: 'Продвинутый'
  }
  return labels[difficulty as keyof typeof labels] || difficulty
}

const getDifficultyColor = (difficulty: string) => {
  const colors = {
    beginner: 'bg-green-100 text-green-800',
    intermediate: 'bg-yellow-100 text-yellow-800',
    advanced: 'bg-red-100 text-red-800'
  }
  return colors[difficulty as keyof typeof colors] || 'bg-gray-100 text-gray-800'
}

const clearFilters = () => {
  searchQuery.value = ''
  selectedCategory.value = ''
  selectedDifficulty.value = ''
}

const loadMore = () => {
  currentPage.value++
  // TODO: Implement pagination
}

onMounted(async () => {
  try {
    const response = await $fetch('/api/roadmap/get?isPublic=true')
    roadmaps.value = response || []
  } catch (error) {
    console.error('Error loading roadmaps:', error)
  } finally {
    loading.value = false
  }
})

definePageMeta({
  title: 'Роадмапы - Платформа обучения',
})
</script>

<style scoped>
.line-clamp-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.roadmap-card {
  transition: transform 0.2s ease-in-out;
}

.roadmap-card:hover {
  transform: translateY(-2px);
}
</style>
