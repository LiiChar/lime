export default defineEventHandler(() => {
  return (`
<!DOCTYPE html>
<html lang="ru">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Roadmap API Documentation</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <script>
        tailwind.config = {
            theme: {
                extend: {
                    colors: {
                        primary: {
                            50: '#f7fdee',
                            100: '#e9fbcf',
                            200: '#d4f7ab',
                            300: '#b5f27b',
                            400: '#8fe63f',
                            500: '#6cd323',
                            600: '#50ae1c',
                            700: '#3f8a18',
                            800: '#346e16',
                            900: '#2c5a15',
                            950: '#152f09',
                        },
                        lime: {
                            50: '#f7fdee',
                            100: '#e9fbcf',
                            200: '#d4f7ab',
                            300: '#b5f27b',
                            400: '#8fe63f',
                            500: '#6cd323',
                            600: '#50ae1c',
                            700: '#3f8a18',
                            800: '#346e16',
                            900: '#2c5a15',
                            950: '#152f09',
                        }
                    }
                }
            }
        }
    </script>
    <style>
        .method-get { background-color: #10b981; }
        .method-post { background-color: #3b82f6; }
        .method-put { background-color: #f59e0b; }
        .method-delete { background-color: #ef4444; }
        .code-block {
            background-color: #1f2937;
            color: #e5e7eb;
            font-family: 'Monaco', 'Menlo', 'Ubuntu Mono', monospace;
            padding: 1rem;
            border-radius: 0.5rem;
            overflow-x: auto;
        }
        .tab-button {
            transition: all 0.2s;
        }
        .tab-button.active {
            background-color: #6cd323;
            color: white;
        }
    </style>
</head>
<body class="bg-gray-50 min-h-screen">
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
                <button onclick="showTab('overview')" class="tab-button active px-4 py-2 rounded-md text-sm font-medium" id="tab-overview">
                    Обзор
                </button>
                <button onclick="showTab('endpoints')" class="tab-button px-4 py-2 rounded-md text-sm font-medium" id="tab-endpoints">
                    Endpoints
                </button>
                <button onclick="showTab('examples')" class="tab-button px-4 py-2 rounded-md text-sm font-medium" id="tab-examples">
                    Примеры
                </button>
            </div>
        </div>

        <!-- Overview Tab -->
        <div id="content-overview" class="tab-content">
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
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Endpoints Tab -->
        <div id="content-endpoints" class="tab-content hidden">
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
                                <span class="method-post text-white px-2 py-1 rounded text-xs font-bold mr-3">POST</span>
                                <code class="text-gray-900 font-mono">/api/user/register</code>
                            </div>
                            <p class="text-gray-600 mb-3">Регистрация нового пользователя</p>
                            <div class="code-block text-xs">
{
  "email": "user@example.com",
  "username": "johndoe",
  "password": "securepassword123",
  "firstName": "John",
  "lastName": "Doe"
}
                            </div>
                        </div>

                        <div class="border rounded-lg p-4">
                            <div class="flex items-center mb-3">
                                <span class="method-post text-white px-2 py-1 rounded text-xs font-bold mr-3">POST</span>
                                <code class="text-gray-900 font-mono">/api/user/login</code>
                            </div>
                            <p class="text-gray-600 mb-3">Авторизация пользователя</p>
                            <div class="code-block text-xs">
{
  "login": "test@example.com",
  "password": "password"
}
                            </div>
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
                                <span class="method-get text-white px-2 py-1 rounded text-xs font-bold mr-3">GET</span>
                                <code class="text-gray-900 font-mono">/api/roadmap</code>
                            </div>
                            <p class="text-gray-600 mb-3">Получить роадмапы с фильтрами</p>
                            <div class="text-sm text-gray-500">Query параметры: id, authorId, isPublic, category</div>
                        </div>

                        <div class="border rounded-lg p-4">
                            <div class="flex items-center mb-3">
                                <span class="method-post text-white px-2 py-1 rounded text-xs font-bold mr-3">POST</span>
                                <code class="text-gray-900 font-mono">/api/roadmap</code>
                            </div>
                            <p class="text-gray-600 mb-3">Создать новый роадмап</p>
                            <div class="code-block text-xs">
{
  "title": "Изучение React",
  "description": "Курс по современному React",
  "category": "Frontend",
  "difficulty": "intermediate",
  "estimatedDuration": 8,
  "isPublic": true,
  "authorId": 1,
  "tags": ["react", "javascript", "frontend"]
}
                            </div>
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
                                <span class="method-get text-white px-2 py-1 rounded text-xs font-bold mr-3">GET</span>
                                <code class="text-gray-900 font-mono">/api/information-block</code>
                            </div>
                            <p class="text-gray-600 mb-3">Получить информационные блоки</p>
                            <div class="text-sm text-gray-500">Query параметры: id, roadmapId, type</div>
                        </div>

                        <div class="border rounded-lg p-4">
                            <div class="flex items-center mb-3">
                                <span class="method-post text-white px-2 py-1 rounded text-xs font-bold mr-3">POST</span>
                                <code class="text-gray-900 font-mono">/api/information-block</code>
                            </div>
                            <p class="text-gray-600 mb-3">Создать информационный блок</p>
                            <div class="code-block text-xs">
{
  "roadmapId": 1,
  "title": "Введение в HTML",
  "content": "HTML - это язык разметки...",
  "type": "mandatory",
  "order": 1,
  "estimatedTime": 30,
  "resources": [
    {"title": "MDN HTML Guide", "url": "https://developer.mozilla.org/en-US/docs/Web/HTML"}
  ]
}
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Progress Endpoints -->
                <div class="bg-white rounded-lg shadow-sm border">
                    <div class="border-b px-6 py-4">
                        <h3 class="text-lg font-semibold text-gray-900">Прогресс</h3>
                        <p class="text-gray-600">Отслеживание прогресса обучения</p>
                    </div>
                    <div class="p-6 space-y-4">
                        <div class="border rounded-lg p-4">
                            <div class="flex items-center mb-3">
                                <span class="method-get text-white px-2 py-1 rounded text-xs font-bold mr-3">GET</span>
                                <code class="text-gray-900 font-mono">/api/progress</code>
                            </div>
                            <p class="text-gray-600 mb-3">Получить прогресс пользователя</p>
                            <div class="text-sm text-gray-500">Query параметры: userId, roadmapId</div>
                        </div>

                        <div class="border rounded-lg p-4">
                            <div class="flex items-center mb-3">
                                <span class="method-put text-white px-2 py-1 rounded text-xs font-bold mr-3">PUT</span>
                                <code class="text-gray-900 font-mono">/api/progress/{id}</code>
                            </div>
                            <p class="text-gray-600 mb-3">Обновить прогресс</p>
                            <div class="code-block text-xs">
{
  "status": "completed",
  "notes": "Отличный материал!"
}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Examples Tab -->
        <div id="content-examples" class="tab-content hidden">
            <div class="space-y-6">
                <div class="bg-white rounded-lg shadow-sm border p-6">
                    <h3 class="text-lg font-semibold mb-4">Примеры использования API</h3>

                    <div class="space-y-4">
                        <div>
                            <h4 class="font-medium mb-2">Авторизация пользователя</h4>
                            <div class="code-block">
curl -X POST http://localhost:3000/api/user/login \\
  -H "Content-Type: application/json" \\
  -d '{
    "login": "test@example.com",
    "password": "password"
  }'
                            </div>
                        </div>

                        <div>
                            <h4 class="font-medium mb-2">Получение публичных роадмапов</h4>
                            <div class="code-block">
curl http://localhost:3000/api/roadmap/get?isPublic=true
                            </div>
                        </div>

                        <div>
                            <h4 class="font-medium mb-2">Получение информационных блоков роадмапа</h4>
                            <div class="code-block">
curl http://localhost:3000/api/information-block.get?roadmapId=1
                            </div>
                        </div>

                        <div>
                            <h4 class="font-medium mb-2">Создание нового роадмапа</h4>
                            <div class="code-block">
curl -X POST http://localhost:3000/api/roadmap \\
  -H "Content-Type: application/json" \\
  -d '{
    "title": "Изучение Vue.js",
    "description": "Современный курс Vue.js",
    "category": "Frontend",
    "difficulty": "intermediate",
    "estimatedDuration": 6,
    "isPublic": true,
    "authorId": 1,
    "tags": ["vue", "javascript", "frontend"]
  }'
                            </div>
                        </div>
                    </div>
                </div>

                <div class="bg-lime-50 border border-lime-200 rounded-lg p-6">
                    <div class="flex items-start">
                        <svg class="w-6 h-6 text-lime-600 mt-0.5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path>
                        </svg>
                        <div>
                            <h4 class="font-semibold text-lime-900 mb-1">Тестирование</h4>
                            <p class="text-lime-800 text-sm">
                                Используйте Postman, Insomnia или любой HTTP клиент для тестирования API endpoints.
                                Все примеры выше можно выполнить непосредственно в терминале с помощью curl.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <script>
        function showTab(tabName) {
            // Hide all tabs
            const tabs = document.querySelectorAll('.tab-content');
            tabs.forEach(tab => tab.classList.add('hidden'));

            // Remove active class from all buttons
            const buttons = document.querySelectorAll('.tab-button');
            buttons.forEach(button => button.classList.remove('active'));

            // Show selected tab
            document.getElementById('content-' + tabName).classList.remove('hidden');
            document.getElementById('tab-' + tabName).classList.add('active');
        }

        // Show overview tab by default
        document.addEventListener('DOMContentLoaded', function() {
            showTab('overview');
        });
    </script>
</body>
</html>`
)   
});
