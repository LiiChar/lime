import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core';

export const quiz = sqliteTable('quiz', {
  id: integer().primaryKey({ autoIncrement: true }),
  roadmapId: integer().notNull(),
  informationBlockId: integer().notNull(),
  title: text().notNull(),
  description: text(),
  isRequired: integer({ mode: 'boolean' }).notNull().default(true),
  passingScore: integer().notNull().default(70), // percentage
  timeLimit: integer(), // in minutes
  createdAt: integer({ mode: 'timestamp' }).notNull(),
  updatedAt: integer({ mode: 'timestamp' }).notNull(),
});

export const question = sqliteTable('question', {
  id: integer().primaryKey({ autoIncrement: true }),
  quizId: integer().notNull(),
  questionText: text().notNull(),
  questionType: text().notNull(), // 'multiple_choice', 'true_false', 'short_answer', 'essay'
  options: text(), // JSON string for multiple choice options
  correctAnswer: text().notNull(), // JSON string for multiple correct answers
  explanation: text(),
  points: integer().notNull().default(1),
  order: integer().notNull(),
  createdAt: integer({ mode: 'timestamp' }).notNull(),
  updatedAt: integer({ mode: 'timestamp' }).notNull(),
});

export const quizAttempt = sqliteTable('quiz_attempt', {
  id: integer().primaryKey({ autoIncrement: true }),
  userId: integer().notNull(),
  quizId: integer().notNull(),
  startedAt: integer({ mode: 'timestamp' }).notNull(),
  completedAt: integer({ mode: 'timestamp' }),
  score: integer(), // percentage
  isPassed: integer({ mode: 'boolean' }),
  timeSpent: integer(), // in minutes
  createdAt: integer({ mode: 'timestamp' }).notNull(),
  updatedAt: integer({ mode: 'timestamp' }).notNull(),
});

export const questionResponse = sqliteTable('question_response', {
  id: integer().primaryKey({ autoIncrement: true }),
  attemptId: integer().notNull(),
  questionId: integer().notNull(),
  userAnswer: text().notNull(),
  isCorrect: integer({ mode: 'boolean' }),
  pointsEarned: integer().notNull().default(0),
  timeSpent: integer(), // in seconds
  createdAt: integer({ mode: 'timestamp' }).notNull(),
});
