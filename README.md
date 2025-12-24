# Roadmap Learning Platform

Платформа для создания и изучения роадмапов с отслеживанием прогресса, тестами и интерактивными информационными блоками.

## Возможности

- ✅ Создание и управление роадмапами
- ✅ Информационные блоки разных типов (обязательные, рекомендованные, опциональные, для сведения)
- ✅ Система пользователей с аутентификацией
- ✅ Отслеживание прогресса обучения
- ✅ Тесты и вопросы для проверки знаний
- ✅ Связи между блоками информации
- ✅ API для всех CRUD операций

## Быстрый старт

### 1. Установка зависимостей
```bash
npm install
```

### 2. Настройка базы данных
```bash
# Генерация миграций
npm run db:generate

# Применение миграций
npm run db:migrate

# Или пуш схемы напрямую (для разработки)
npm run db:push
```

### 3. Заполнение тестовыми данными
```bash
npm run db:seed
```

### 4. Запуск сервера разработки
```bash
npm run dev
```

Сервер будет доступен на `http://localhost:3000`

## Тестовые данные

После запуска `npm run db:seed` будут созданы:
- Тестовый пользователь: `test@example.com` / `password`
- Роадмап "Введение в веб-разработку" с 4 информационными блоками
- Тест по HTML с вопросами

## API Документация

Документация API доступна по адресу: `http://localhost:3000/api/docs`

### Основные endpoints

#### Пользователи
- `POST /api/user/register` - Регистрация
- `POST /api/user/login` - Авторизация

#### Роадмапы
- `GET /api/roadmap` - Получить роадмапы
- `POST /api/roadmap` - Создать роадмап
- `PUT /api/roadmap/{id}` - Обновить роадмап
- `DELETE /api/roadmap/{id}` - Удалить роадмап

#### Информационные блоки
- `GET /api/information-block` - Получить блоки
- `POST /api/information-block` - Создать блок
- `PUT /api/information-block/{id}` - Обновить блок
- `DELETE /api/information-block/{id}` - Удалить блок

#### Прогресс
- `GET /api/progress` - Получить прогресс
- `PUT /api/progress/{id}` - Обновить прогресс

## Примеры использования API

### Авторизация
```bash
curl -X POST http://localhost:3000/api/user/login \
  -H "Content-Type: application/json" \
  -d '{"login": "test@example.com", "password": "password"}'
```

### Получение публичных роадмапов
```bash
curl http://localhost:3000/api/roadmap?isPublic=true
```

### Создание роадмапа
```bash
curl -X POST http://localhost:3000/api/roadmap \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Изучение React",
    "description": "Курс по современному React",
    "category": "Frontend",
    "difficulty": "intermediate",
    "estimatedDuration": 8,
    "isPublic": true,
    "authorId": 1,
    "tags": ["react", "javascript", "frontend"]
  }'
```

## Типы информационных блоков

- `mandatory` - Обязательно (красный)
- `recommended` - Рекомендовано (зеленый)
- `optional` - Необязательно (синий)
- `for_reference` - Принять к сведению (серый)

## Структура проекта

```
├── app/                    # Nuxt приложение
│   ├── components/         # Vue компоненты
│   ├── pages/             # Страницы
│   ├── types/             # TypeScript типы
│   └── layouts/           # Макеты
├── server/
│   ├── api/               # API endpoints
│   └── db/                # База данных
│       ├── schemes/       # Схемы таблиц
│       ├── drizzle/       # Миграции
│       └── seed.ts        # Тестовые данные
└── package.json
```

## Скрипты

- `npm run dev` - Сервер разработки
- `npm run build` - Сборка для продакшена
- `npm run db:seed` - Заполнение тестовыми данными
- `npm run db:studio` - Drizzle Studio для просмотра БД
- `npm run db:generate` - Генерация миграций
- `npm run db:migrate` - Применение миграций
- `npm run db:push` - Пуш схемы в БД

## Технологии

- **Frontend**: Nuxt 4, Vue 3, TypeScript
- **Backend**: Nuxt Server API
- **Database**: SQLite + Drizzle ORM
- **Auth**: bcrypt для хеширования паролей
