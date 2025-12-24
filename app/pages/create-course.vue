<template>
  <div class="create-course-page">
    <div class="min-h-screen bg-gray-50">
      <!-- Header -->
      <div class="bg-white shadow-sm border-b border-gray-200">
        <div class="container mx-auto px-4 py-4">
          <div class="flex items-center justify-between">
            <div class="flex items-center space-x-4">
              <NuxtLink to="/roadmaps" class="text-gray-600 hover:text-lime-600">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path>
                </svg>
              </NuxtLink>
              <div>
                <h1 class="text-2xl font-bold text-gray-900">Создание курса</h1>
                <p class="text-gray-600">Создайте новый интерактивный курс с дорожной картой</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Content -->
      <div class="container mx-auto px-4 py-8">
        <div class="max-w-4xl mx-auto">
          <!-- Course Form -->
          <div class="bg-white rounded-lg shadow-sm border p-8 mb-8">
            <h2 class="text-xl font-semibold text-gray-900 mb-6">Основная информация</h2>

            <form @submit.prevent="createCourse" class="space-y-6">
              <!-- Title -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Название курса *
                </label>
                <input
                  v-model="courseForm.title"
                  type="text"
                  required
                  class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-lime-500 focus:border-transparent"
                  placeholder="Например: Введение в веб-разработку"
                >
              </div>

              <!-- Description -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Описание курса *
                </label>
                <textarea
                  v-model="courseForm.description"
                  required
                  rows="4"
                  class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-lime-500 focus:border-transparent"
                  placeholder="Опишите, что изучит студент в этом курсе..."
                ></textarea>
              </div>

              <!-- Category and Difficulty -->
              <div class="grid md:grid-cols-2 gap-6">
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">
                    Категория *
                  </label>
                  <select
                    v-model="courseForm.category"
                    required
                    class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-lime-500 focus:border-transparent"
                  >
                    <option value="">Выберите категорию</option>
                    <option value="Web Development">Веб-разработка</option>
                    <option value="Data Science">Data Science</option>
                    <option value="Mobile Development">Мобильная разработка</option>
                    <option value="DevOps">DevOps</option>
                    <option value="Design">Дизайн</option>
                    <option value="Marketing">Маркетинг</option>
                    <option value="Programming">Программирование</option>
                    <option value="Database">Базы данных</option>
                  </select>
                </div>

                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">
                    Уровень сложности *
                  </label>
                  <select
                    v-model="courseForm.difficulty"
                    required
                    class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-lime-500 focus:border-transparent"
                  >
                    <option value="">Выберите уровень</option>
                    <option value="beginner">Начинающий</option>
                    <option value="intermediate">Средний</option>
                    <option value="advanced">Продвинутый</option>
                  </select>
                </div>
              </div>

              <!-- Duration and Tags -->
              <div class="grid md:grid-cols-2 gap-6">
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">
                    Продолжительность (недели)
                  </label>
                  <input
                    v-model.number="courseForm.estimatedDuration"
                    type="number"
                    min="1"
                    max="52"
                    class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-lime-500 focus:border-transparent"
                    placeholder="8"
                  >
                </div>

                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">
                    Теги (через запятую)
                  </label>
                  <input
                    v-model="courseForm.tags"
                    type="text"
                    class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-lime-500 focus:border-transparent"
                    placeholder="html, css, javascript, web"
                  >
                </div>
              </div>

              <!-- Public/Private -->
              <div>
                <label class="flex items-center">
                  <input
                    v-model="courseForm.isPublic"
                    type="checkbox"
                    class="rounded border-gray-300 text-lime-600 focus:ring-lime-500"
                  >
                  <span class="ml-2 text-sm text-gray-700">Сделать курс публичным</span>
                </label>
              </div>
            </form>
          </div>

          <!-- Information Blocks -->
          <div class="bg-white rounded-lg shadow-sm border p-8 mb-8">
            <div class="flex justify-between items-center mb-6">
              <h2 class="text-xl font-semibold text-gray-900">Блоки информации</h2>
              <button
                @click="addBlock"
                class="px-4 py-2 bg-lime-600 hover:bg-lime-700 text-white rounded-lg font-medium transition-colors"
              >
                + Добавить блок
              </button>
            </div>

            <!-- Blocks List -->
            <div class="space-y-6">
              <div
                v-for="(block, index) in courseForm.informationBlocks"
                :key="index"
                class="border border-gray-200 rounded-lg p-6"
                :class="{ 'border-lime-300 bg-lime-50': block === editingBlock }"
              >
                <div class="flex justify-between items-start mb-4">
                  <div class="flex items-center space-x-4">
                    <span class="flex items-center justify-center w-8 h-8 bg-lime-100 text-lime-800 rounded-full font-semibold text-sm">
                      {{ index + 1 }}
                    </span>
                    <div>
                      <h3 class="font-semibold text-gray-900">{{ block.title || 'Без названия' }}</h3>
                      <p class="text-sm text-gray-600">{{ block.type }}</p>
                    </div>
                  </div>
                  <div class="flex items-center space-x-2">
                    <button
                      @click="editBlock(block)"
                      class="px-3 py-1 text-sm bg-blue-600 hover:bg-blue-700 text-white rounded transition-colors"
                    >
                      ✏️ Редактировать
                    </button>
                    <button
                      @click="removeBlock(index)"
                      class="px-3 py-1 text-sm bg-red-600 hover:bg-red-700 text-white rounded transition-colors"
                    >
                      🗑️ Удалить
                    </button>
                  </div>
                </div>

                <div v-if="block.content" class="text-sm text-gray-700 line-clamp-2">
                  {{ block.content.substring(0, 100) }}...
                </div>
              </div>

              <div v-if="courseForm.informationBlocks.length === 0" class="text-center py-12 text-gray-500">
                <svg class="mx-auto h-12 w-12 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                </svg>
                <p>Добавьте блоки информации для вашего курса</p>
              </div>
            </div>
          </div>

          <!-- Actions -->
          <div class="flex justify-end space-x-4">
            <NuxtLink
              to="/roadmaps"
              class="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Отмена
            </NuxtLink>
            <button
              @click="createCourse"
              :disabled="loading"
              class="px-6 py-3 bg-lime-600 hover:bg-lime-700 text-white rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span v-if="loading">Создание...</span>
              <span v-else>Создать курс</span>
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Block Editor Modal -->
    <div v-if="showBlockEditor" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div class="bg-white rounded-lg max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        <div class="p-8">
          <div class="flex justify-between items-center mb-6">
            <h3 class="text-xl font-semibold text-gray-900">
              {{ editingBlock ? 'Редактирование блока' : 'Новый блок' }}
            </h3>
            <button
              @click="closeBlockEditor"
              class="text-gray-400 hover:text-gray-600"
            >
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
              </svg>
            </button>
          </div>

          <form @submit.prevent="saveBlock" class="space-y-6">
            <!-- Title -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Название блока *
              </label>
              <input
                v-model="blockForm.title"
                type="text"
                required
                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-lime-500 focus:border-transparent"
                placeholder="Например: Основы HTML"
              >
            </div>

            <!-- Type -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Тип блока *
              </label>
              <select
                v-model="blockForm.type"
                required
                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-lime-500 focus:border-transparent"
              >
                <option value="mandatory">Обязательный</option>
                <option value="recommended">Рекомендуемый</option>
                <option value="optional">Необязательный</option>
                <option value="for_reference">Для справки</option>
              </select>
            </div>

            <!-- Content (Markdown) -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Содержание (Markdown) *
              </label>
              <textarea
                v-model="blockForm.content"
                required
                rows="12"
                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-lime-500 focus:border-transparent font-mono text-sm"
                placeholder="# Заголовок

## Подзаголовок

**Жирный текст** и *курсив*.

```javascript
console.log('Пример кода');
```

- Список 1
- Список 2

[Ссылка](https://example.com)"
              ></textarea>
              <p class="text-xs text-gray-500 mt-1">
                Используйте Markdown для форматирования текста, кода и ссылок
              </p>
            </div>

            <!-- Order and Time -->
            <div class="grid md:grid-cols-2 gap-6">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Порядок в курсе
                </label>
                <input
                  v-model.number="blockForm.order"
                  type="number"
                  min="1"
                  class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-lime-500 focus:border-transparent"
                >
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Время на изучение (минуты)
                </label>
                <input
                  v-model.number="blockForm.estimatedTime"
                  type="number"
                  min="1"
                  class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-lime-500 focus:border-transparent"
                >
              </div>
            </div>

            <!-- Resources -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Дополнительные ресурсы
              </label>
              <div class="space-y-3">
                <div
                  v-for="(resource, resourceIndex) in blockForm.resources"
                  :key="resourceIndex"
                  class="flex space-x-3"
                >
                  <input
                    v-model="resource.title"
                    type="text"
                    placeholder="Название ресурса"
                    class="flex-1 px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-lime-500 focus:border-transparent"
                  >
                  <input
                    v-model="resource.url"
                    type="url"
                    placeholder="https://..."
                    class="flex-1 px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-lime-500 focus:border-transparent"
                  >
                  <button
                    @click="removeResource(resourceIndex)"
                    type="button"
                    class="px-3 py-2 text-red-600 hover:text-red-800"
                  >
                    ✕
                  </button>
                </div>
                <button
                  @click="addResource"
                  type="button"
                  class="text-lime-600 hover:text-lime-800 text-sm font-medium"
                >
                  + Добавить ресурс
                </button>
              </div>
            </div>

            <!-- Actions -->
            <div class="flex justify-end space-x-4 pt-6">
              <button
                @click="closeBlockEditor"
                type="button"
                class="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Отмена
              </button>
              <button
                type="submit"
                class="px-4 py-2 bg-lime-600 hover:bg-lime-700 text-white rounded-lg font-medium transition-colors"
              >
                {{ editingBlock ? 'Сохранить изменения' : 'Добавить блок' }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Roadmap, InformationBlock } from '~/types/info'

const router = useRouter()

// Form data
const courseForm = ref({
  title: '',
  description: '',
  category: '',
  difficulty: 'beginner' as const,
  estimatedDuration: 8,
  tags: '',
  isPublic: true,
  informationBlocks: [] as Partial<InformationBlock>[]
})

const loading = ref(false)
const showBlockEditor = ref(false)
const editingBlock = ref<Partial<InformationBlock> | null>(null)

const blockForm = ref({
  title: '',
  type: 'mandatory' as const,
  content: '',
  order: 1,
  estimatedTime: 30,
  resources: [] as { title: string; url: string }[]
})

// Block management
const addBlock = () => {
  editingBlock.value = null
  blockForm.value = {
    title: '',
    type: 'mandatory',
    content: '',
    order: courseForm.value.informationBlocks.length + 1,
    estimatedTime: 30,
    resources: []
  }
  showBlockEditor.value = true
}

const editBlock = (block: Partial<InformationBlock>) => {
  editingBlock.value = block
  blockForm.value = {
    title: block.title || '',
    type: block.type || 'mandatory',
    content: block.content || '',
    order: block.order || 1,
    estimatedTime: block.estimatedTime || 30,
    resources: block.resources ? JSON.parse(block.resources) : []
  }
  showBlockEditor.value = true
}

const removeBlock = (index: number) => {
  courseForm.value.informationBlocks.splice(index, 1)
  // Update orders
  courseForm.value.informationBlocks.forEach((block, i) => {
    if (block.order) block.order = i + 1
  })
}

const closeBlockEditor = () => {
  showBlockEditor.value = false
  editingBlock.value = null
}

const saveBlock = () => {
  const blockData = {
    title: blockForm.value.title,
    type: blockForm.value.type,
    content: blockForm.value.content,
    order: blockForm.value.order,
    estimatedTime: blockForm.value.estimatedTime,
    resources: JSON.stringify(blockForm.value.resources)
  }

  if (editingBlock.value) {
    // Update existing block
    Object.assign(editingBlock.value, blockData)
  } else {
    // Add new block
    courseForm.value.informationBlocks.push(blockData)
  }

  closeBlockEditor()
}

// Resource management
const addResource = () => {
  blockForm.value.resources.push({ title: '', url: '' })
}

const removeResource = (index: number) => {
  blockForm.value.resources.splice(index, 1)
}

// Course creation
const createCourse = async () => {
  if (!courseForm.value.title || !courseForm.value.description ||
      !courseForm.value.category || !courseForm.value.difficulty) {
    alert('Пожалуйста, заполните все обязательные поля')
    return
  }

  if (courseForm.value.informationBlocks.length === 0) {
    alert('Добавьте хотя бы один блок информации')
    return
  }

  loading.value = true

  try {
    // Create roadmap
    const roadmapData = {
      title: courseForm.value.title,
      description: courseForm.value.description,
      category: courseForm.value.category,
      difficulty: courseForm.value.difficulty,
      estimatedDuration: courseForm.value.estimatedDuration,
      tags: JSON.stringify(courseForm.value.tags.split(',').map(tag => tag.trim()).filter(tag => tag)),
      isPublic: courseForm.value.isPublic,
      authorId: 1 // TODO: Get from auth
    }

    const roadmapResponse = await $fetch('/api/roadmap/post', {
      method: 'POST',
      body: roadmapData
    })

    if (roadmapResponse.id) {
      // Create information blocks
      for (const block of courseForm.value.informationBlocks) {
        await $fetch('/api/information-block/post', {
          method: 'POST',
          body: {
            ...block,
            roadmapId: roadmapResponse.id
          }
        })
      }

      // Redirect to the created course
      await router.push(`/course/${roadmapResponse.id}`)
    }
  } catch (error) {
    console.error('Error creating course:', error)
    alert('Ошибка при создании курса. Попробуйте еще раз.')
  } finally {
    loading.value = false
  }
}

definePageMeta({
  title: 'Создание курса - LimeRoadmaps',
})
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
