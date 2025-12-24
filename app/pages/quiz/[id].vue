<template>
  <div class="quiz-page">
    <div class="container mx-auto px-4 py-8 max-w-4xl">
      <!-- Header -->
      <div class="bg-white rounded-lg shadow-sm border p-6 mb-6">
        <div class="flex justify-between items-start mb-4">
          <div>
            <h1 class="text-2xl font-bold text-gray-900 mb-2">{{ quiz.title }}</h1>
            <p class="text-gray-600">{{ quiz.description }}</p>
          </div>
          <div class="text-right">
            <div class="text-sm text-gray-500 mb-1">
              Вопрос {{ currentQuestionIndex + 1 }} из {{ quiz.questions.length }}
            </div>
            <div class="w-32 bg-gray-200 rounded-full h-2">
              <div
                class="bg-lime-600 h-2 rounded-full transition-all duration-300"
                :style="{ width: progress + '%' }"
              ></div>
            </div>
          </div>
        </div>

        <!-- Quiz Info -->
        <div class="flex items-center justify-between text-sm text-gray-500">
          <div class="flex items-center space-x-4">
            <span v-if="quiz.timeLimit" class="flex items-center">
              <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
              {{ quiz.timeLimit }} мин
            </span>
            <span class="flex items-center">
              <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
              Проходной балл: {{ quiz.passingScore }}%
            </span>
          </div>
          <div v-if="timeRemaining" class="flex items-center text-red-600">
            <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
            {{ formatTime(timeRemaining) }}
          </div>
        </div>
      </div>

      <!-- Loading State -->
      <div v-if="loading" class="text-center py-12">
        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-lime-600 mx-auto"></div>
        <p class="text-gray-600 mt-4">Загрузка теста...</p>
      </div>

      <!-- Quiz Content -->
      <div v-else-if="!completed">
        <div class="bg-white rounded-lg shadow-sm border p-6 mb-6">
          <!-- Question -->
          <div class="mb-6">
            <h2 class="text-xl font-semibold text-gray-900 mb-4">
              {{ currentQuestion.questionText }}
            </h2>

            <!-- Options -->
            <div class="space-y-3">
              <div
                v-for="(option, index) in currentQuestion.options"
                :key="index"
                class="option-item p-4 border rounded-lg cursor-pointer transition-all hover:bg-gray-50"
                :class="{
                  'border-lime-500 bg-lime-50': selectedAnswers[currentQuestionIndex] === index,
                  'border-gray-200': selectedAnswers[currentQuestionIndex] !== index
                }"
                @click="selectAnswer(index)"
              >
                <div class="flex items-center">
                  <div
                    class="w-6 h-6 rounded-full border-2 mr-3 flex items-center justify-center"
                    :class="{
                      'border-lime-500 bg-lime-500': selectedAnswers[currentQuestionIndex] === index,
                      'border-gray-300': selectedAnswers[currentQuestionIndex] !== index
                    }"
                  >
                    <div
                      v-if="selectedAnswers[currentQuestionIndex] === index"
                      class="w-2 h-2 bg-white rounded-full"
                    ></div>
                  </div>
                  <span class="text-gray-700">{{ option }}</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Navigation -->
          <div class="flex justify-between">
            <button
              @click="previousQuestion"
              :disabled="currentQuestionIndex === 0"
              class="px-6 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Предыдущий
            </button>

            <button
              v-if="currentQuestionIndex < quiz.questions.length - 1"
              @click="nextQuestion"
              class="btn-primary"
            >
              Следующий
            </button>

            <button
              v-else
              @click="finishQuiz"
              class="btn-primary"
            >
              Завершить тест
            </button>
          </div>
        </div>

        <!-- Question Navigation -->
        <div class="bg-white rounded-lg shadow-sm border p-4">
          <h3 class="text-sm font-medium text-gray-900 mb-3">Вопросы:</h3>
          <div class="flex flex-wrap gap-2">
            <button
              v-for="(question, index) in quiz.questions"
              :key="index"
              @click="goToQuestion(index)"
              class="w-8 h-8 rounded-full text-sm font-medium transition-colors"
              :class="{
                'bg-lime-600 text-white': index === currentQuestionIndex,
                'bg-lime-100 text-lime-800': selectedAnswers[index] !== undefined && index !== currentQuestionIndex,
                'bg-gray-100 text-gray-600': selectedAnswers[index] === undefined && index !== currentQuestionIndex
              }"
            >
              {{ index + 1 }}
            </button>
          </div>
        </div>
      </div>

      <!-- Results -->
      <div v-else class="bg-white rounded-lg shadow-sm border p-6">
        <div class="text-center mb-8">
          <div class="w-16 h-16 bg-lime-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg v-if="score >= quiz.passingScore" class="w-8 h-8 text-lime-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
            <svg v-else class="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
          </div>
          <h2 class="text-2xl font-bold text-gray-900 mb-2">
            {{ score >= quiz.passingScore ? 'Тест пройден!' : 'Тест не пройден' }}
          </h2>
          <p class="text-gray-600">
            Ваш результат: {{ score }}% (проходной балл: {{ quiz.passingScore }}%)
          </p>
        </div>

        <!-- Score Details -->
        <div class="bg-gray-50 rounded-lg p-4 mb-6">
          <div class="grid md:grid-cols-3 gap-4 text-center">
            <div>
              <div class="text-2xl font-bold text-lime-600">{{ correctAnswers }}</div>
              <div class="text-sm text-gray-600">Правильных ответов</div>
            </div>
            <div>
              <div class="text-2xl font-bold text-red-600">{{ quiz.questions.length - correctAnswers }}</div>
              <div class="text-sm text-gray-600">Неправильных ответов</div>
            </div>
            <div>
              <div class="text-2xl font-bold text-blue-600">{{ quiz.questions.length }}</div>
              <div class="text-sm text-gray-600">Всего вопросов</div>
            </div>
          </div>
        </div>

        <!-- Review Answers -->
        <div class="mb-6">
          <h3 class="text-lg font-semibold mb-4">Обзор ответов:</h3>
          <div class="space-y-3">
            <div
              v-for="(question, index) in quiz.questions"
              :key="index"
              class="border rounded-lg p-4"
              :class="{
                'border-green-200 bg-green-50': isCorrectAnswer(index),
                'border-red-200 bg-red-50': !isCorrectAnswer(index)
              }"
            >
              <div class="flex items-start justify-between">
                <div class="flex-1">
                  <h4 class="font-medium mb-2">{{ question.questionText }}</h4>
                  <div class="text-sm text-gray-600">
                    <div class="mb-1">
                      <span class="font-medium">Ваш ответ:</span>
                      {{ getSelectedAnswerText(index) }}
                    </div>
                    <div v-if="!isCorrectAnswer(index)" class="mb-1">
                      <span class="font-medium">Правильный ответ:</span>
                      {{ getCorrectAnswerText(index) }}
                    </div>
                    <div v-if="question.explanation" class="mt-2 p-2 bg-white rounded text-gray-700">
                      <strong>Пояснение:</strong> {{ question.explanation }}
                    </div>
                  </div>
                </div>
                <div class="ml-4">
                  <svg
                    :class="['w-6 h-6', isCorrectAnswer(index) ? 'text-green-600' : 'text-red-600']"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      v-if="isCorrectAnswer(index)"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    ></path>
                    <path
                      v-else
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M6 18L18 6M6 6l12 12"
                    ></path>
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Actions -->
        <div class="flex justify-center space-x-4">
          <NuxtLink to="/roadmaps" class="btn-secondary">
            К роадмапам
          </NuxtLink>
          <button @click="retakeQuiz" class="btn-primary">
            Пройти заново
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Quiz, Question } from '~/types/info'

const route = useRoute()
const router = useRouter()

const quiz = ref<Quiz & { questions: Question[] }>({
  id: 0,
  title: '',
  description: '',
  roadmapId: 0,
  informationBlockId: 0,
  isRequired: false,
  passingScore: 0,
  timeLimit: 0,
  questions: [],
  createdAt: new Date(),
  updatedAt: new Date()
})

const loading = ref(true)
const currentQuestionIndex = ref(0)
const selectedAnswers = ref<number[]>([])
const completed = ref(false)
const score = ref(0)
const correctAnswers = ref(0)
const startTime = ref<Date | null>(null)
const timeRemaining = ref<number | null>(null)
const timer = ref<NodeJS.Timeout | null>(null)

const currentQuestion = computed(() => quiz.value.questions[currentQuestionIndex.value])
const progress = computed(() => ((currentQuestionIndex.value + 1) / quiz.value.questions.length) * 100)

const selectAnswer = (answerIndex: number) => {
  selectedAnswers.value[currentQuestionIndex.value] = answerIndex
}

const nextQuestion = () => {
  if (currentQuestionIndex.value < quiz.value.questions.length - 1) {
    currentQuestionIndex.value++
  }
}

const previousQuestion = () => {
  if (currentQuestionIndex.value > 0) {
    currentQuestionIndex.value--
  }
}

const goToQuestion = (questionIndex: number) => {
  currentQuestionIndex.value = questionIndex
}

const finishQuiz = () => {
  calculateScore()
  completed.value = true
  if (timer.value) {
    clearInterval(timer.value)
  }
}

const retakeQuiz = () => {
  selectedAnswers.value = []
  currentQuestionIndex.value = 0
  completed.value = false
  score.value = 0
  correctAnswers.value = 0
  startTime.value = new Date()
  initializeTimer()
}

const calculateScore = () => {
  correctAnswers.value = 0
  quiz.value.questions.forEach((question, index) => {
    if (isCorrectAnswer(index)) {
      correctAnswers.value++
    }
  })
  score.value = Math.round((correctAnswers.value / quiz.value.questions.length) * 100)
}

const isCorrectAnswer = (questionIndex: number) => {
  const question = quiz.value.questions[questionIndex]
  const selectedAnswer = selectedAnswers.value[questionIndex]
  const correctAnswers = JSON.parse(question.correctAnswer)

  return correctAnswers.includes(selectedAnswer)
}

const getSelectedAnswerText = (questionIndex: number) => {
  const question = quiz.value.questions[questionIndex]
  const selectedAnswer = selectedAnswers.value[questionIndex]
  const options = JSON.parse(question.options)
  return options[selectedAnswer] || 'Не отвечено'
}

const getCorrectAnswerText = (questionIndex: number) => {
  const question = quiz.value.questions[questionIndex]
  const correctAnswers = JSON.parse(question.correctAnswer)
  const options = JSON.parse(question.options)
  return correctAnswers.map((index: number) => options[index]).join(', ')
}

const formatTime = (seconds: number) => {
  const mins = Math.floor(seconds / 60)
  const secs = seconds % 60
  return `${mins}:${secs.toString().padStart(2, '0')}`
}

const initializeTimer = () => {
  if (quiz.value.timeLimit) {
    timeRemaining.value = quiz.value.timeLimit * 60
    timer.value = setInterval(() => {
      if (timeRemaining.value && timeRemaining.value > 0) {
        timeRemaining.value--
      } else if (timeRemaining.value === 0 && !completed.value) {
        finishQuiz()
      }
    }, 1000)
  }
}

onMounted(async () => {
  try {
    const quizId = parseInt(route.params.id as string)

    // Load quiz
    const quizResponse = await $fetch(`/api/quiz.get?id=${quizId}`)
    if (quizResponse && quizResponse.length > 0) {
      quiz.value = quizResponse[0]
    }

    // Initialize answers array
    selectedAnswers.value = new Array(quiz.value.questions.length).fill(undefined)

    startTime.value = new Date()
    initializeTimer()

  } catch (error) {
    console.error('Error loading quiz:', error)
  } finally {
    loading.value = false
  }
})

onUnmounted(() => {
  if (timer.value) {
    clearInterval(timer.value)
  }
})

definePageMeta({
  title: 'Тест - LimeRoadmaps',
})
</script>

<style scoped>
.option-item:hover {
  border-color: #6cd323;
}
</style>
