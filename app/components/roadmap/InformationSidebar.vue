<template>
  <div
    v-if="isOpen"
    class="fixed inset-0 z-50 overflow-hidden"
  >
    <!-- Backdrop -->
    <div class="absolute inset-0 bg-gray-600 bg-opacity-75 transition-opacity"></div>

    <!-- Sidebar -->
    <div class="absolute inset-y-0 right-0 max-w-full flex">
      <div class="relative w-screen max-w-md">
        <div class="h-full flex flex-col bg-white shadow-xl">
          <!-- Header -->
          <div class="flex items-center justify-between px-4 py-6 bg-lime-600 text-white">
            <h2 class="text-lg font-medium">{{ block.title }}</h2>
            <button
              @click="close"
              class="rounded-md text-white hover:text-gray-200 focus:outline-none focus:ring-2 focus:ring-white"
            >
              <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
              </svg>
            </button>
          </div>

          <!-- Content -->
          <div class="flex-1 overflow-y-auto" @click="close">
            <div class="p-6" @click.stop>
              <!-- Block Type Badge -->
              <div class="mb-4">
                <span
                  :class="[
                    'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium',
                    getBlockTypeColor(block.type)
                  ]"
                >
                  {{ getBlockTypeLabel(block.type) }}
                </span>
              </div>

              <!-- Content -->
              <div class="mb-6">
                <MarkdownRenderer :content="block.content" />
              </div>

              <!-- Meta Info -->
              <div class="bg-gray-50 rounded-lg p-4 mb-6">
                <div class="grid grid-cols-2 gap-4 text-sm text-gray-600">
                  <div v-if="block.estimatedTime">
                    <div class="flex items-center">
                      <svg class="w-4 h-4 mr-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                      </svg>
                      {{ block.estimatedTime }} мин
                    </div>
                  </div>
                  <div>
                    <div class="flex items-center">
                      <svg class="w-4 h-4 mr-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"></path>
                      </svg>
                      Порядок: {{ block.order }}
                    </div>
                  </div>
                  <div>
                    <div class="flex items-center">
                      <svg class="w-4 h-4 mr-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
                      </svg>
                      Просмотры: 1,234
                    </div>
                  </div>
                  <div>
                    <div class="flex items-center">
                      <svg class="w-4 h-4 mr-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"></path>
                      </svg>
                      Рейтинг: 4.8
                    </div>
                  </div>
                </div>

                <!-- Navigation -->
                <div class="mt-4 pt-4 border-t border-gray-200">
                  <div class="flex justify-between items-center">
                    <button
                      class="flex items-center text-gray-600 hover:text-lime-600 transition-colors"
                      :disabled="!hasPrevious"
                    >
                      <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path>
                      </svg>
                      Предыдущий
                    </button>

                    <span class="text-xs text-gray-500">
                      {{ currentBlockIndex + 1 }} из {{ totalBlocks }}
                    </span>

                    <button
                      class="flex items-center text-gray-600 hover:text-lime-600 transition-colors"
                      :disabled="!hasNext"
                    >
                      Следующий
                      <svg class="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
                      </svg>
                    </button>
                  </div>
                </div>
              </div>

              <!-- Resources -->
              <div v-if="block.resources && JSON.parse(block.resources).length > 0" class="mb-6">
                <h3 class="text-lg font-medium text-gray-900 mb-3">Полезные материалы</h3>
                <div class="space-y-3">
                  <div
                    v-for="resource in JSON.parse(block.resources)"
                    :key="resource.title"
                    class="flex items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <svg class="h-5 w-5 text-lime-600 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"></path>
                    </svg>
                    <div class="flex-1 min-w-0">
                      <a
                        :href="resource.url"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="text-lime-600 hover:text-lime-800 font-medium truncate block"
                      >
                        {{ resource.title }}
                      </a>
                    </div>
                    <svg class="h-4 w-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path>
                    </svg>
                  </div>
                </div>
              </div>

              <!-- Add Resource Button -->
              <div class="mb-6">
                <button
                  @click="showAddResource = !showAddResource"
                  class="flex items-center text-lime-600 hover:text-lime-800 font-medium"
                >
                  <svg class="h-5 w-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path>
                  </svg>
                  Добавить материал
                </button>

                <!-- Add Resource Form -->
                <div v-if="showAddResource" class="mt-3 p-4 bg-gray-50 rounded-lg">
                  <div class="space-y-3">
                    <input
                      v-model="newResource.title"
                      type="text"
                      placeholder="Название материала"
                      class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-lime-500"
                    >
                    <input
                      v-model="newResource.url"
                      type="url"
                      placeholder="Ссылка на материал"
                      class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-lime-500"
                    >
                    <div class="flex gap-2">
                      <button
                        @click="addResource"
                        class="px-4 py-2 bg-lime-600 text-white rounded-md hover:bg-lime-700 transition-colors"
                      >
                        Добавить
                      </button>
                      <button
                        @click="showAddResource = false"
                        class="px-4 py-2 text-gray-600 hover:text-gray-800"
                      >
                        Отмена
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Likes and Comments -->
              <div class="border-t pt-6">
                <!-- Like Button -->
                <div class="flex items-center justify-between mb-4">
                  <button
                    @click="toggleLike"
                    class="flex items-center space-x-2 text-gray-600 hover:text-red-600 transition-colors"
                  >
                    <svg
                      :class="['h-5 w-5', isLiked ? 'text-red-600 fill-current' : '']"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
                    </svg>
                    <span>{{ likesCount }} лайков</span>
                  </button>

                  <button
                    @click="showComments = !showComments"
                    class="flex items-center space-x-2 text-gray-600 hover:text-lime-600 transition-colors"
                  >
                    <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path>
                    </svg>
                    <span>{{ comments.length }} комментариев</span>
                  </button>
                </div>

                <!-- Comments Section -->
                <div v-if="showComments" class="space-y-4">
                  <!-- Add Comment -->
                  <div class="bg-gray-50 rounded-lg p-4">
                    <textarea
                      v-model="newComment"
                      placeholder="Оставьте комментарий..."
                      rows="3"
                      class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-lime-500 resize-none"
                    ></textarea>
                    <div class="flex justify-end mt-2">
                      <button
                        @click="addComment"
                        class="px-4 py-2 bg-lime-600 text-white rounded-md hover:bg-lime-700 transition-colors"
                      >
                        Отправить
                      </button>
                    </div>
                  </div>

                  <!-- Comments List -->
                  <div v-if="comments.length > 0" class="space-y-3">
                    <div
                      v-for="comment in comments"
                      :key="comment.id"
                      class="bg-gray-50 rounded-lg p-4"
                    >
                      <div class="flex items-start space-x-3">
                        <div class="w-8 h-8 bg-lime-100 rounded-full flex items-center justify-center flex-shrink-0">
                          <span class="text-sm font-medium text-lime-700">
                            {{ comment.author?.[0] || 'U' }}
                          </span>
                        </div>
                        <div class="flex-1">
                          <div class="flex items-center space-x-2 mb-1">
                            <span class="font-medium text-gray-900">{{ comment.author }}</span>
                            <span class="text-sm text-gray-500">{{ formatDate(comment.createdAt) }}</span>
                          </div>
                          <p class="text-gray-700">{{ comment.content }}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div v-else class="text-center py-4 text-gray-500">
                    Пока нет комментариев. Будьте первым!
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { InformationBlock } from '~/types/info'
import MarkdownRenderer from '~/components/ui/MarkdownRenderer.vue'

interface Comment {
  id: number
  author: string
  content: string
  createdAt: Date
}

interface Resource {
  title: string
  url: string
}

const props = defineProps<{
  block: InformationBlock
  isOpen: boolean
}>()

const emit = defineEmits<{
  close: []
}>()

const showComments = ref(false)
const showAddResource = ref(false)
const isLiked = ref(false)
const likesCount = ref(0)
const newComment = ref('')
const newResource = ref<Resource>({ title: '', url: '' })

// Navigation properties
const currentBlockIndex = ref(0)
const totalBlocks = ref(1)
const hasPrevious = computed(() => currentBlockIndex.value > 0)
const hasNext = computed(() => currentBlockIndex.value < totalBlocks.value - 1)

// Mock data - in real app this would come from API
const comments = ref<Comment[]>([
  {
    id: 1,
    author: 'Иван Петров',
    content: 'Отличное объяснение! Теперь все понятно.',
    createdAt: new Date('2025-01-20')
  },
  {
    id: 2,
    author: 'Мария Сидорова',
    content: 'Спасибо за полезные ссылки!',
    createdAt: new Date('2025-01-19')
  }
])

const close = () => {
  emit('close')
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

const toggleLike = () => {
  isLiked.value = !isLiked.value
  likesCount.value += isLiked.value ? 1 : -1
}

const addComment = () => {
  if (newComment.value.trim()) {
    comments.value.unshift({
      id: Date.now(),
      author: 'Текущий пользователь', // TODO: Get from auth
      content: newComment.value,
      createdAt: new Date()
    })
    newComment.value = ''
  }
}

const addResource = () => {
  if (newResource.value.title && newResource.value.url) {
    // TODO: Save to database
    console.log('Adding resource:', newResource.value)
    newResource.value = { title: '', url: '' }
    showAddResource.value = false
  }
}

const formatDate = (date: Date) => {
  return new Intl.DateTimeFormat('ru-RU', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  }).format(new Date(date))
}
</script>
