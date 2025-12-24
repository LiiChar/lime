<template>
  <div class="roadmap-detail">
    <div v-if="loading" class="text-center py-12">
      <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
      <p class="text-gray-600 mt-4">Загрузка роадмапа...</p>
    </div>

    <div v-else-if="roadmap">
      <!-- Header -->
      <div class="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-12">
        <div class="container mx-auto px-4">
          <div class="flex items-center justify-between">
            <div>
              <h1 class="text-4xl font-bold mb-4">{{ roadmap.title }}</h1>
              <p class="text-xl opacity-90 mb-6">{{ roadmap.description }}</p>
              <div class="flex items-center space-x-6">
                <span class="flex items-center">
                  <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                  </svg>
                  {{ roadmap.estimatedDuration }} недель
                </span>
                <span class="px-3 py-1 bg-white/20 rounded-full">
                  {{ getDifficultyLabel(roadmap.difficulty) }}
                </span>
                <span>{{ roadmap.category }}</span>
              </div>
            </div>
            <div class="text-right">
              <NuxtLink
                :to="`/course/${roadmap.id}`"
              >
                <button
                  @click="startRoadmap"
                  class="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
                >
                  {{ userProgress ? 'Продолжить обучение' : 'Начать обучение' }}
              </button>
              </NuxtLink>
            </div>
          </div>
        </div>
      </div>

      <!-- Progress Bar -->
      <div v-if="userProgress" class="bg-gray-100 py-4">
        <div class="container mx-auto px-4">
          <div class="flex items-center justify-between mb-2">
            <span class="text-sm font-medium text-gray-700">Прогресс обучения</span>
            <span class="text-sm text-gray-600">{{ Math.round(overallProgress) }}%</span>
          </div>
          <div class="w-full bg-gray-200 rounded-full h-2">
            <div
              class="bg-blue-600 h-2 rounded-full transition-all duration-300"
              :style="{ width: overallProgress + '%' }"
            ></div>
          </div>
        </div>
      </div>

      <!-- Content -->
      <div class="container mx-auto px-4 py-8">
        <!-- Tags -->
        <div v-if="roadmap.tags" class="mb-8">
          <h3 class="text-lg font-semibold mb-4">Теги</h3>
          <div class="flex flex-wrap gap-2">
            <span
              v-for="tag in JSON.parse(roadmap.tags)"
              :key="tag"
              class="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm"
            >
              {{ tag }}
            </span>
          </div>
        </div>

        <!-- Information Blocks -->
        <div v-if="informationBlocks.length > 0">
          <h2 class="text-2xl font-bold mb-6">Информационные блоки</h2>
          <div class="space-y-6">
            <div
              v-for="block in informationBlocks"
              :key="block.id"
              class="border rounded-lg p-6 hover:shadow-md transition-shadow cursor-pointer"
              @click="openBlockSidebar(block)"
            >
              <div class="flex justify-between items-start mb-4">
                <h3 class="text-xl font-semibold hover:text-lime-600 transition-colors">{{ block.title }}</h3>
                <div class="flex items-center space-x-2">
                  <span
                    :class="[
                      'px-2 py-1 text-xs rounded-full',
                      getBlockTypeColor(block.type)
                    ]"
                  >
                    {{ getBlockTypeLabel(block.type) }}
                  </span>
                  <span class="text-sm text-gray-500">Порядок: {{ block.order }}</span>
                </div>
              </div>

              <p class="text-gray-700 mb-4 line-clamp-3">{{ block.content }}</p>

              <div class="flex items-center justify-between">
                <div class="flex items-center space-x-4 text-sm text-gray-600">
                  <span v-if="block.estimatedTime" class="flex items-center">
                    <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                    {{ block.estimatedTime }} мин
                  </span>
                  <span v-if="block.resources" class="flex items-center">
                    <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"></path>
                    </svg>
                    {{ JSON.parse(block.resources).length }} ресурсов
                  </span>
                </div>
                <div class="flex items-center space-x-2">
                  <button
                    @click.stop="markBlockComplete(block.id)"
                    class="px-3 py-1 bg-green-600 text-white text-sm rounded hover:bg-green-700 transition-colors"
                  >
                    ✓ Готово
                  </button>
                  <button
                    @click.stop="openBlockSidebar(block)"
                    class="px-3 py-1 border border-lime-600 text-lime-600 text-sm rounded hover:bg-lime-50 transition-colors"
                  >
                    Подробнее
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div v-else class="text-center py-12">
          <p class="text-gray-600">Информационные блоки не найдены</p>
        </div>
      </div>
    </div>

    <div v-else class="text-center py-12">
      <p class="text-gray-600">Роадмап не найден</p>
      <NuxtLink to="/roadmaps" class="text-blue-600 hover:text-blue-800">
        Вернуться к списку роадмапов
      </NuxtLink>
    </div>

    <!-- Information Sidebar -->
    <InformationSidebar
      v-if="selectedBlock"
      :block="selectedBlock"
      :is-open="!!selectedBlock"
      @close="closeBlockSidebar"
    />
  </div>
</template>

<script setup lang="ts">
import type { Roadmap, InformationBlock } from '~/types/info'
import InformationSidebar from '~/components/roadmap/InformationSidebar.vue'

const route = useRoute()

const roadmap = ref<Roadmap | null>(null)
const informationBlocks = ref<InformationBlock[]>([])
const selectedBlock = ref<InformationBlock | null>(null)
const userProgress = ref(null)
const overallProgress = ref(0)
const loading = ref(true)

const getDifficultyLabel = (difficulty: string) => {
  const labels = {
    beginner: 'Начинающий',
    intermediate: 'Средний',
    advanced: 'Продвинутый'
  }
  return labels[difficulty as keyof typeof labels] || difficulty
}

const getBlockTypeLabel = (type: string) => {
  const labels = {
    optional: 'Необязательно',
    recommended: 'Рекомендовано',
    mandatory: 'Обязательно',
    for_reference: 'Принять к сведению'
  }
  return labels[type as keyof typeof labels] || type
}

const getBlockTypeColor = (type: string) => {
  const colors = {
    optional: 'bg-blue-100 text-blue-800',
    recommended: 'bg-green-100 text-green-800',
    mandatory: 'bg-red-100 text-red-800',
    for_reference: 'bg-gray-100 text-gray-800'
  }
  return colors[type as keyof typeof colors] || 'bg-gray-100 text-gray-800'
}

const startRoadmap = async () => {
  // TODO: Implement roadmap start functionality
  console.log('Starting roadmap:', route.params.id)
}

const openBlockSidebar = (block: InformationBlock) => {
  selectedBlock.value = block
}

const closeBlockSidebar = () => {
  selectedBlock.value = null
}

const markBlockComplete = async (blockId: number) => {
  // TODO: Implement block completion functionality
  console.log('Marking block complete:', blockId)
}

onMounted(async () => {
  try {
    const roadmapId = parseInt(route.params.id as string)

    // Load roadmap
    const roadmapResponse: Roadmap[] = await $fetch(`/api/roadmap/get?id=${roadmapId}`)
    if (roadmapResponse && roadmapResponse.length > 0) {
      roadmap.value = roadmapResponse[0]
    }

    // Load information blocks
    if (roadmap.value) {
      const blocksResponse: InformationBlock[] = await $fetch(`/api/information-block/get?roadmapId=${roadmap.value.id}`)
      informationBlocks.value = blocksResponse || []
    }

    // TODO: Load user progress
    // const progressResponse = await $fetch('/api/progress')

  } catch (error) {
    console.error('Error loading roadmap:', error)
  } finally {
    loading.value = false
  }
})

definePageMeta({
  title: 'Роадмап - Платформа обучения',
})
</script>

<style scoped>
.roadmap-detail {
  min-height: 100vh;
}
</style>
