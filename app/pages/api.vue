<template>
  <div class="api-docs-page">
    <div class="min-h-screen bg-gray-50">
      <div class="container mx-auto px-4 py-8 max-w-6xl">
        <!-- Header -->
        <div class="text-center mb-12">
          <div class="flex items-center justify-center mb-6">
            <div class="w-12 h-12 bg-lime-500 rounded-lg flex items-center justify-center mr-4">
              <svg class="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path>
              </svg>
            </div>
            <h1 class="text-4xl font-bold text-gray-900">LimeRoadmaps API</h1>
          </div>
          <p class="text-xl text-gray-600 mb-4">Полная документация API для платформы роадмапов</p>
          <div class="flex items-center justify-center space-x-4 text-sm text-gray-500">
            <span class="bg-lime-100 text-lime-800 px-3 py-1 rounded-full">Версия 1.0.0</span>
            <span class="bg-blue-100 text-blue-800 px-3 py-1 rounded-full">REST API</span>
            <span class="bg-green-100 text-green-800 px-3 py-1 rounded-full">SQLite Database</span>
          </div>
        </div>

        <!-- Test Data Info -->
        <div class="bg-lime-50 border border-lime-200 rounded-lg p-6 mb-8">
          <div class="flex items-start">
            <svg class="w-6 h-6 text-lime-600 mt-0.5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
            <div>
              <h3 class="text-lg font-semibold text-lime-900 mb-2">Тестовые данные</h3>
              <p class="text-lime-800 mb-2">
                Для тестирования API доступны следующие учетные данные:
              </p>
              <div class="bg-white rounded p-3 font-mono text-sm">
                Email: <span class="text-lime-600">test@example.com</span><br>
                Password: <span class="text-lime-600">password</span><br>
                Username: <span class="text-lime-600">testuser</span>
              </div>
              <p class="text-sm text-lime-700 mt-2">
                Запустите <code class="bg-lime-200 px-2 py-1 rounded">npm run db:seed</code> для загрузки тестовых данных
              </p>
            </div>
          </div>
        </div>

        <!-- Navigation Tabs -->
        <div class="mb-8">
          <div class="flex space-x-1 bg-gray-200 p-1 rounded-lg w-fit">
            <button
              @click="activeTab = 'overview'"
              :class="['tab-button px-4 py-2 rounded-md text-sm font-medium', activeTab === 'overview' ? 'active' : '']"
            >
              Обзор
            </button>
            <button
              @click="activeTab = 'endpoints'"
              :class="['tab-button px-4 py-2 rounded-md text-sm font-medium', activeTab === 'endpoints' ? 'active' : '']"
            >
              Endpoints
            </button>
            <button
              @click="activeTab = 'examples'"
              :class="['tab-button px-4 py-2 rounded-md text-sm font-medium', activeTab === 'examples' ? 'active' : '']"
            >
              Примеры
            </button>
          </div>
        </div>

        <!-- Overview Tab -->
        <div v-if="activeTab === 'overview'" class="tab-content">
          <div class="grid md:grid-cols-2 gap-8">
            <div class="space-y-6">
              <div class="bg-white rounded-lg shadow-sm border p-6">
                <h3 class="text-lg font-semibold mb-3 flex items-center">
                  <svg class="w-5 h-5 text-lime-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                  </svg>
                  Основные возможности
                </h3>
                <ul class="space-y-2 text-gray-600">
                  <li class="flex items-center">
                    <span class="w-2 h-2 bg-lime-500 rounded-full mr-3"></span>
                    Управление роадмапами
                  </li>
                  <li class="flex items-center">
                    <span class="w-2 h-2 bg-lime-500 rounded-full mr-3"></span>
                    Информационные блоки разных типов
                  </li>
                  <li class="flex items-center">
                    <span class="w-2 h-2 bg-lime-500 rounded-full mr-3"></span>
                    Система пользователей
                  </li>
                  <li class="flex items-center">
                    <span class="w-2 h-2 bg-lime-500 rounded-full mr-3"></span>
                    Отслеживание прогресса
                  </li>
                  <li class="flex items-center">
                    <span class="w-2 h-2 bg-lime-500 rounded-full mr-3"></span>
                    Интерактивные тесты и квизы
                  </li>
                </ul>
              </div>

              <div class="bg-white rounded-lg shadow-sm border p-6">
                <h3 class="text-lg font-semibold mb-3 flex items-center">
                  <svg class="w-5 h-5 text-blue-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path>
                  </svg>
                  Типы данных
                </h3>
                <div class="grid grid-cols-2 gap-3 text-sm">
                  <div class="bg-gray-50 p-3 rounded">
                    <div class="font-medium text-gray-900">Roadmaps</div>
                    <div class="text-gray-600">Обучающие пути</div>
                  </div>
                  <div class="bg-gray-50 p-3 rounded">
                    <div class="font-medium text-gray-900">Info Blocks</div>
                    <div class="text-gray-600">Блоки информации</div>
                  </div>
                  <div class="bg-gray-50 p-3 rounded">
                    <div class="font-medium text-gray-900">Users</div>
                    <div class="text-gray-600">Пользователи</div>
                  </div>
                  <div class="bg-gray-50 p-3 rounded">
                    <div class="font-medium text-gray-900">Progress</div>
                    <div class="text-gray-600">Прогресс обучения</div>
                  </div>
                  <div class="bg-gray-50 p-3 rounded">
                    <div class="font-medium text-gray-900">Quizzes</div>
                    <div class="text-gray-600">Тесты и вопросы</div>
                  </div>
                  <div class="bg-gray-50 p-3 rounded">
                    <div class="font-medium text-gray-900">Comments</div>
                    <div class="text-gray-600">Комментарии</div>
                  </div>
                </div>
              </div>
            </div>

            <div class="space-y-6">
              <div class="bg-white rounded-lg shadow-sm border p-6">
                <h3 class="text-lg font-semibold mb-3 flex items-center">
                  <svg class="w-5 h-5 text-purple-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                  </svg>
                  Быстрый старт
                </h3>
                <div class="space-y-3">
                  <div class="flex items-center space-x-3">
                    <span class="bg-lime-100 text-lime-800 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold">1</span>
                    <span class="text-gray-700">npm run db:seed</span>
                  </div>
                  <div class="flex items-center space-x-3">
                    <span class="bg-lime-100 text-lime-800 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold">2</span>
                    <span class="text-gray-700">npm run dev</span>
                  </div>
                  <div class="flex items-center space-x-3">
                    <span class="bg-lime-100 text-lime-800 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold">3</span>
                    <span class="text-gray-700">Тестируйте API</span>
                  </div>
                </div>
              </div>

              <div class="bg-white rounded-lg shadow-sm border p-6">
                <h3 class="text-lg font-semibold mb-3 flex items-center">
                  <svg class="w-5 h-5 text-green-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                  </svg>
                  Технологии
                </h3>
                <div class="flex flex-wrap gap-2">
                  <span class="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs">Nuxt 4</span>
                  <span class="bg-green-100 text-green-800 px-2 py-1 rounded text-xs">Node.js</span>
                  <span class="bg-purple-100 text-purple-800 px-2 py-1 rounded text-xs">SQLite</span>
                  <span class="bg-yellow-100 text-yellow-800 px-2 py-1 rounded text-xs">Drizzle ORM</span>
                  <span class="bg-red-100 text-red-800 px-2 py-1 rounded text-xs">TypeScript</span>
                  <span class="bg-indigo-100 text-indigo-800 px-2 py-1 rounded text-xs">Tailwind CSS</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Endpoints Tab -->
        <div v-if="activeTab === 'endpoints'" class="tab-content">
          <div class="space-y-8">
            <!-- User Endpoints -->
            <div class="bg-white rounded-lg shadow-sm border">
              <div class="border-b px-6 py-4">
                <h3 class="text-lg font-semibold text-gray-900">Пользователи</h3>
                <p class="text-gray-600">Управление пользователями и аутентификация</p>
              </div>
              <div class="p-6 space-y-4">
                <div class="border rounded-lg p-4">
                  <div class="flex items-center mb-3">
                    <span class="bg-blue-600 text-white px-2 py-1 rounded text-xs font-bold mr-3">POST</span>
                    <code class="text-gray-900 font-mono">/api/user/register</code>
                  </div>
                  <p class="text-gray-600 mb-3">Регистрация нового пользователя</p>
                  <pre class="bg-gray-800 text-gray-100 p-3 rounded text-xs overflow-x-auto"><code>{
  "email": "user@example.com",
  "username": "johndoe",
  "password": "securepassword123",
  "firstName": "John",
  "lastName": "Doe"
}</code></pre>
                </div>

                <div class="border rounded-lg p-4">
                  <div class="flex items-center mb-3">
                    <span class="bg-blue-600 text-white px-2 py-1 rounded text-xs font-bold mr-3">POST</span>
                    <code class="text-gray-900 font-mono">/api/user/login</code>
                  </div>
                  <p class="text-gray-600 mb-3">Авторизация пользователя</p>
                  <pre class="bg-gray-800 text-gray-100 p-3 rounded text-xs overflow-x-auto"><code>{
  "login": "test@example.com",
  "password": "password"
}</code></pre>
                </div>
              </div>
            </div>

            <!-- Roadmap Endpoints -->
            <div class="bg-white rounded-lg shadow-sm border">
              <div class="border-b px-6 py-4">
                <h3 class="text-lg font-semibold text-gray-900">Роадмапы</h3>
                <p class="text-gray-600">Управление обучающими роадмапами</p>
              </div>
              <div class="p-6 space-y-4">
                <div class="border rounded-lg p-4">
                  <div class="flex items-center mb-3">
                    <span class="bg-green-600 text-white px-2 py-1 rounded text-xs font-bold mr-3">GET</span>
                    <code class="text-gray-900 font-mono">/api/roadmap/get</code>
                  </div>
                  <p class="text-gray-600 mb-3">Получить роадмапы с фильтрами</p>
                  <div class="text-sm text-gray-500">Query параметры: id, authorId, isPublic, category</div>
                </div>

                <div class="border rounded-lg p-4">
                  <div class="flex items-center mb-3">
                    <span class="bg-blue-600 text-white px-2 py-1 rounded text-xs font-bold mr-3">POST</span>
                    <code class="text-gray-900 font-mono">/api/roadmap</code>
                  </div>
                  <p class="text-gray-600 mb-3">Создать новый роадмап</p>
                  <pre class="bg-gray-800 text-gray-100 p-3 rounded text-xs overflow-x-auto"><code>{
  "title": "Изучение React",
  "description": "Курс по современному React",
  "category": "Frontend",
  "difficulty": "intermediate",
  "estimatedDuration": 8,
  "isPublic": true,
  "authorId": 1,
  "tags": ["react", "javascript", "frontend"]
}</code></pre>
                </div>
              </div>
            </div>

            <!-- Info Blocks Endpoints -->
            <div class="bg-white rounded-lg shadow-sm border">
              <div class="border-b px-6 py-4">
                <h3 class="text-lg font-semibold text-gray-900">Информационные блоки</h3>
                <p class="text-gray-600">Управление блоками информации</p>
              </div>
              <div class="p-6 space-y-4">
                <div class="border rounded-lg p-4">
                  <div class="flex items-center mb-3">
                    <span class="bg-green-600 text-white px-2 py-1 rounded text-xs font-bold mr-3">GET</span>
                    <code class="text-gray-900 font-mono">/api/information-block.get</code>
                  </div>
                  <p class="text-gray-600 mb-3">Получить информационные блоки</p>
                  <div class="text-sm text-gray-500">Query параметры: id, roadmapId, type</div>
                </div>

                <div class="border rounded-lg p-4">
                  <div class="flex items-center mb-3">
                    <span class="bg-blue-600 text-white px-2 py-1 rounded text-xs font-bold mr-3">POST</span>
                    <code class="text-gray-900 font-mono">/api/information-block</code>
                  </div>
                  <p class="text-gray-600 mb-3">Создать информационный блок</p>
                  <pre class="bg-gray-800 text-gray-100 p-3 rounded text-xs overflow-x-auto"><code>{
  "roadmapId": 1,
  "title": "Введение в HTML",
  "content": "HTML - это язык разметки...",
  "type": "mandatory",
  "order": 1,
  "estimatedTime": 30,
  "resources": [
    {"title": "MDN HTML Guide", "url": "https://developer.mozilla.org/en-US/docs/Web/HTML"}
  ]
}</code></pre>
                </div>
              </div>
            </div>

            <!-- Quiz Endpoints -->
            <div class="bg-white rounded-lg shadow-sm border">
              <div class="border-b px-6 py-4">
                <h3 class="text-lg font-semibold text-gray-900">Тесты и квизы</h3>
                <p class="text-gray-600">Управление тестами и вопросами</p>
              </div>
              <div class="p-6 space-y-4">
                <div class="border rounded-lg p-4">
                  <div class="flex items-center mb-3">
                    <span class="bg-green-600 text-white px-2 py-1 rounded text-xs font-bold mr-3">GET</span>
                    <code class="text-gray-900 font-mono">/api/quiz.get</code>
                  </div>
                  <p class="text-gray-600 mb-3">Получить квизы</p>
                  <div class="text-sm text-gray-500">Query параметры: roadmapId, informationBlockId</div>
                </div>

                <div class="border rounded-lg p-4">
                  <div class="flex items-center mb-3">
                    <span class="bg-blue-600 text-white px-2 py-1 rounded text-xs font-bold mr-3">POST</span>
                    <code class="text-gray-900 font-mono">/api/quiz</code>
                  </div>
                  <p class="text-gray-600 mb-3">Создать квиз</p>
                  <pre class="bg-gray-800 text-gray-100 p-3 rounded text-xs overflow-x-auto"><code>{
  "roadmapId": 1,
  "informationBlockId": 1,
  "title": "Тест по HTML",
  "description": "Проверьте свои знания HTML",
  "isRequired": true,
  "passingScore": 70,
  "timeLimit": 15
}</code></pre>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Examples Tab -->
        <div v-if="activeTab === 'examples'" class="tab-content">
          <div class="space-y-6">
            <div class="bg-white rounded-lg shadow-sm border p-6">
              <h3 class="text-lg font-semibold mb-4">Примеры использования API</h3>

              <div class="space-y-6">
                <div class="border-l-4 border-lime-500 pl-4">
                  <h4 class="font-medium mb-2 flex items-center">
                    <svg class="w-5 h-5 text-lime-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path>
                    </svg>
                    Авторизация пользователя
                  </h4>
                  <pre class="bg-gray-800 text-gray-100 p-4 rounded text-sm overflow-x-auto"><code>curl -X POST http://localhost:3000/api/user/login \\
  -H "Content-Type: application/json" \\
  -d '{
    "login": "test@example.com",
    "password": "password"
  }'</code></pre>
                </div>

                <div class="border-l-4 border-blue-500 pl-4">
                  <h4 class="font-medium mb-2 flex items-center">
                    <svg class="w-5 h-5 text-blue-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                    </svg>
                    Получение роадмапов
                  </h4>
                  <pre class="bg-gray-800 text-gray-100 p-4 rounded text-sm overflow-x-auto"><code>curl http://localhost:3000/api/roadmap/get?isPublic=true</code></pre>
                </div>

                <div class="border-l-4 border-purple-500 pl-4">
                  <h4 class="font-medium mb-2 flex items-center">
                    <svg class="w-5 h-5 text-purple-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
                    </svg>
                    Создание квиза
                  </h4>
                  <pre class="bg-gray-800 text-gray-100 p-4 rounded text-sm overflow-x-auto"><code>curl -X POST http://localhost:3000/api/quiz \\
  -H "Content-Type: application/json" \\
  -d '{
    "roadmapId": 1,
    "informationBlockId": 1,
    "title": "Тест по HTML",
    "description": "Проверьте свои знания HTML",
    "isRequired": true,
    "passingScore": 70,
    "timeLimit": 15
  }'</code></pre>
                </div>
              </div>
            </div>

            <div class="bg-lime-50 border border-lime-200 rounded-lg p-6">
              <div class="flex items-start">
                <svg class="w-6 h-6 text-lime-600 mt-0.5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path>
                </svg>
                <div>
                  <h4 class="font-semibold text-lime-900 mb-1">Инструменты для тестирования</h4>
                  <p class="text-lime-800 text-sm mb-2">
                    Используйте следующие инструменты для тестирования API:
                  </p>
                  <div class="flex flex-wrap gap-2">
                    <a href="https://www.postman.com/" target="_blank" class="bg-white text-lime-700 px-3 py-1 rounded text-sm hover:bg-lime-100 transition-colors">Postman</a>
                    <a href="https://insomnia.rest/" target="_blank" class="bg-white text-lime-700 px-3 py-1 rounded text-sm hover:bg-lime-100 transition-colors">Insomnia</a>
                    <a href="https://httpie.io/" target="_blank" class="bg-white text-lime-700 px-3 py-1 rounded text-sm hover:bg-lime-100 transition-colors">HTTPie</a>
                    <span class="bg-lime-200 text-lime-800 px-3 py-1 rounded text-sm">curl</span>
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
const activeTab = ref('overview')
</script>

<style scoped>
.tab-button {
  transition: all 0.2s;
}

.tab-button.active {
  background-color: #6cd323;
  color: white;
}

.tab-button:not(.active):hover {
  background-color: #e5e7eb;
}
</style>

<style>
/* Override Tailwind's default gray-800 background for code blocks */
pre {
  background-color: #1f2937 !important;
}
</style>
