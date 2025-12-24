import { db } from "./db";
import { eq } from "drizzle-orm";
import { user, roadmap, informationBlock, quiz, question } from "./schema";

async function seed() {
  console.log("🌱 Seeding database...");

  // Check if data already exists
  const existingUser = await db.query.user.findFirst({
    where: eq(user.email, "test@example.com")
  });

  if (existingUser) {
    console.log("✅ Database already seeded. Skipping...");
    return;
  }

  // Create test user
  const testUser = await db.insert(user).values({
    email: "test@example.com",
    username: "testuser",
    passwordHash: "$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi", // "password"
    firstName: "Test",
    lastName: "User",
    bio: "Test user for development",
    createdAt: new Date(),
    updatedAt: new Date(),
  }).returning();

  console.log("✅ Created test user:", testUser[0].username);

  // Create roadmap
  const testRoadmap = await db.insert(roadmap).values({
    title: "Введение в веб-разработку",
    description: "Полный курс по основам веб-разработки для начинающих",
    category: "Web Development",
    difficulty: "beginner",
    estimatedDuration: 12, // weeks
    isPublic: true,
    authorId: testUser[0].id,
    tags: JSON.stringify(["html", "css", "javascript", "web"]),
    createdAt: new Date(),
    updatedAt: new Date(),
  }).returning();

  console.log("✅ Created roadmap:", testRoadmap[0].title);

  // Create additional roadmaps
  const additionalRoadmaps = await db.insert(roadmap).values([
    {
      title: "Изучение React.js",
      description: "Современный курс по React.js с хуками, контекстом и продвинутыми паттернами",
      category: "Frontend",
      difficulty: "intermediate",
      estimatedDuration: 8,
      isPublic: true,
      authorId: testUser[0].id,
      tags: JSON.stringify(["react", "javascript", "frontend", "hooks", "jsx"]),
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      title: "Python для начинающих",
      description: "Основы программирования на Python: от переменных до объектно-ориентированного программирования",
      category: "Backend",
      difficulty: "beginner",
      estimatedDuration: 10,
      isPublic: true,
      authorId: testUser[0].id,
      tags: JSON.stringify(["python", "programming", "backend", "oop"]),
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      title: "UI/UX Дизайн основы",
      description: "Принципы пользовательского интерфейса и опыта: цвета, типографика, макеты и прототипирование",
      category: "Design",
      difficulty: "beginner",
      estimatedDuration: 6,
      isPublic: true,
      authorId: testUser[0].id,
      tags: JSON.stringify(["ui", "ux", "design", "figma", "prototyping"]),
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      title: "Node.js Backend разработка",
      description: "Создание серверных приложений с Express.js, базами данных и API",
      category: "Backend",
      difficulty: "intermediate",
      estimatedDuration: 12,
      isPublic: true,
      authorId: testUser[0].id,
      tags: JSON.stringify(["nodejs", "express", "api", "backend", "mongodb"]),
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      title: "Data Science с Python",
      description: "Анализ данных, машинное обучение и визуализация с использованием Python",
      category: "Data Science",
      difficulty: "advanced",
      estimatedDuration: 16,
      isPublic: true,
      authorId: testUser[0].id,
      tags: JSON.stringify(["python", "data-science", "machine-learning", "pandas", "numpy"]),
      createdAt: new Date(),
      updatedAt: new Date(),
    }
  ]).returning();

  console.log("✅ Created", additionalRoadmaps.length, "additional roadmaps");

  // Create information blocks for main roadmap
  const blocks = await db.insert(informationBlock).values([
    {
      roadmapId: testRoadmap[0].id,
      title: "Что такое веб-разработка?",
      content: `# Введение в веб-разработку

Веб-разработка - это процесс создания веб-сайтов и веб-приложений, которые работают в интернете. Она включает в себя две основные части:

## Frontend (клиентская часть)

- HTML - структура страницы
- CSS - внешний вид и стили
- JavaScript - интерактивность

## Backend (серверная часть)

- Серверная логика
- Базы данных
- API для связи с frontend

В этом курсе мы начнем с основ frontend разработки.`,
      type: "mandatory",
      order: 1,
      estimatedTime: 20,
      resources: JSON.stringify([
        { title: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Web" },
        { title: "freeCodeCamp", url: "https://www.freecodecamp.org/" },
        { title: "Codecademy", url: "https://www.codecademy.com/" }
      ]),
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      roadmapId: testRoadmap[0].id,
      title: "Основы HTML",
      content: `# HTML - Язык разметки

HTML (HyperText Markup Language) - это стандартный язык разметки для создания веб-страниц. HTML использует специальные теги для структурирования контента.

## Основные теги HTML

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <title>Моя страница</title>
  </head>
  <body>
    <h1>Заголовок страницы</h1>
    <p>Это параграф текста.</p>
    <a href="https://example.com">Ссылка</a>
  </body>
</html>
\`\`\`

## Семантические теги

- \`<header>\` - шапка сайта
- \`<nav>\` - навигация
- \`<main>\` - основное содержимое
- \`<article>\` - статья или пост
- \`<section>\` - раздел
- \`<aside>\` - боковая панель
- \`<footer>\` - подвал сайта`,
      type: "mandatory",
      order: 2,
      estimatedTime: 45,
      resources: JSON.stringify([
        { title: "HTML Tutorial", url: "https://www.w3schools.com/html/" },
        { title: "HTML Reference", url: "https://developer.mozilla.org/en-US/docs/Web/HTML" },
        { title: "HTML5 Doctor", url: "http://html5doctor.com/" }
      ]),
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      roadmapId: testRoadmap[0].id,
      title: "CSS для стилизации",
      content: `# CSS - Каскадные таблицы стилей

CSS (Cascading Style Sheets) используется для описания внешнего вида HTML-документов. CSS позволяет разделить содержимое (HTML) и оформление (CSS).

## Способы подключения CSS

### 1. Внешний файл (рекомендуется)

\`\`\`html
<link rel="stylesheet" href="styles.css">
\`\`\`

### 2. Внутренние стили

\`\`\`html
<style>
  body { background-color: lightblue; }
</style>
\`\`\`

### 3. Inline стили

\`\`\`html
<p style="color: red;">Красный текст</p>
\`\`\`

## Основные селекторы

- \`.class\` - селектор класса
- \`#id\` - селектор ID
- \`element\` - селектор тега
- \`*\` - универсальный селектор

## Box Model

Каждый элемент в CSS имеет:
- Content (содержимое)
- Padding (внутренние отступы)
- Border (рамка)
- Margin (внешние отступы)`,
      type: "mandatory",
      order: 3,
      estimatedTime: 60,
      resources: JSON.stringify([
        { title: "CSS Tutorial", url: "https://www.w3schools.com/css/" },
        { title: "CSS Reference", url: "https://developer.mozilla.org/en-US/docs/Web/CSS" },
        { title: "CSS-Tricks", url: "https://css-tricks.com/" }
      ]),
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      roadmapId: testRoadmap[0].id,
      title: "JavaScript основы",
      content: `# JavaScript - Язык программирования

JavaScript - это высокоуровневый интерпретируемый язык программирования, который позволяет создавать интерактивные веб-страницы.

## Подключение JavaScript

### Внешний файл

\`\`\`html
<script src="script.js"></script>
\`\`\`

### Внутренний код

\`\`\`html
<script>
  console.log("Hello, World!");
</script>
\`\`\`

## Основные концепции

### Переменные

\`\`\`javascript
let name = "John";
const age = 25;
var oldWay = "не рекомендуется";
\`\`\`

### Типы данных

- \`string\` - строки ("hello", 'world')
- \`number\` - числа (42, 3.14)
- \`boolean\` - логические (true, false)
- \`object\` - объекты
- \`array\` - массивы
- \`null\` и \`undefined\`

### Функции

\`\`\`javascript
function greet(name) {
  return "Привет, " + name + "!";
}

const greet = (name) => \`Привет, \${name}!\`;
\`\`\`

### Условные операторы

\`\`\`javascript
if (age >= 18) {
  console.log("Совершеннолетний");
} else {
  console.log("Несовершеннолетний");
}
\`\`\``,
      type: "mandatory",
      order: 4,
      estimatedTime: 90,
      resources: JSON.stringify([
        { title: "JavaScript Tutorial", url: "https://www.w3schools.com/js/" },
        { title: "JavaScript.info", url: "https://javascript.info/" },
        { title: "MDN JavaScript", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" }
      ]),
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      roadmapId: testRoadmap[0].id,
      title: "Инструменты разработчика",
      content: `# Браузерные инструменты разработчика

Современные браузеры имеют встроенные инструменты для разработчиков (DevTools), которые помогают в создании и отладке веб-приложений.

## Как открыть DevTools

- **Chrome/Edge:** F12 или Ctrl+Shift+I
- **Firefox:** F12 или Ctrl+Shift+I
- **Safari:** Cmd+Opt+I (нужно включить в настройках)

## Основные вкладки

### Elements (Элементы)
Просмотр и редактирование HTML и CSS в реальном времени.

### Console (Консоль)
Вывод сообщений JavaScript и выполнение команд.

### Network (Сеть)
Мониторинг сетевых запросов и загрузки ресурсов.

### Sources (Источники)
Отладка JavaScript кода с точками останова.

### Application (Приложение)
Работа с localStorage, cookies, service workers.

## Полезные команды в консоли

\`\`\`javascript
// Вывод в консоль
console.log("Hello World");

// Проверка типа переменной
typeof variable;

// Просмотр свойств объекта
console.dir(object);

// Измерение производительности
console.time("myTimer");
console.timeEnd("myTimer");
\`\`\``,
      type: "recommended",
      order: 5,
      estimatedTime: 30,
      resources: JSON.stringify([
        { title: "Chrome DevTools", url: "https://developers.google.com/web/tools/chrome-devtools" },
        { title: "Firefox DevTools", url: "https://developer.mozilla.org/en-US/docs/Tools" }
      ]),
      createdAt: new Date(),
      updatedAt: new Date(),
    }
  ]).returning();

  console.log("✅ Created", blocks.length, "information blocks");

  // Create quiz
  const testQuiz = await db.insert(quiz).values({
    roadmapId: testRoadmap[0].id,
    informationBlockId: blocks[0].id, // HTML block
    title: "Тест по HTML",
    description: "Проверьте свои знания основ HTML",
    isRequired: true,
    passingScore: 70,
    timeLimit: 15, // minutes
    createdAt: new Date(),
    updatedAt: new Date(),
  }).returning();

  console.log("✅ Created quiz:", testQuiz[0].title);

  // Create questions
  await db.insert(question).values([
    {
      quizId: testQuiz[0].id,
      questionText: "Что означает аббревиатура HTML?",
      questionType: "multiple_choice",
      options: JSON.stringify([
        "HyperText Markup Language",
        "High Tech Modern Language",
        "Home Tool Markup Language",
        "Hyperlink and Text Markup Language"
      ]),
      correctAnswer: JSON.stringify([0]), // Index of correct answer
      explanation: "HTML расшифровывается как HyperText Markup Language - язык гипертекстовой разметки.",
      points: 1,
      order: 1,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      quizId: testQuiz[0].id,
      questionText: "HTML - это язык программирования?",
      questionType: "true_false",
      correctAnswer: JSON.stringify([false]),
      explanation: "HTML - это язык разметки, а не язык программирования.",
      points: 1,
      order: 2,
      createdAt: new Date(),
      updatedAt: new Date(),
    }
  ]);

  console.log("✅ Created quiz questions");

  console.log("🎉 Database seeded successfully!");
  console.log("\nTest credentials:");
  console.log("Email: test@example.com");
  console.log("Password: password");
  console.log("Username: testuser");
}

seed().catch(console.error);
