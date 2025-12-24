import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core';

export const userProgress = sqliteTable('user_progress', {
  id: integer().primaryKey({ autoIncrement: true }),
  userId: integer().notNull(),
  roadmapId: integer().notNull(),
  informationBlockId: integer().notNull(),
  status: text().notNull().default('not_started'), // 'not_started', 'in_progress', 'completed', 'skipped'
  startedAt: integer({ mode: 'timestamp' }),
  completedAt: integer({ mode: 'timestamp' }),
  notes: text(),
  createdAt: integer({ mode: 'timestamp' }).notNull(),
  updatedAt: integer({ mode: 'timestamp' }).notNull(),
});

export const roadmapProgress = sqliteTable('roadmap_progress', {
  id: integer().primaryKey({ autoIncrement: true }),
  userId: integer().notNull(),
  roadmapId: integer().notNull(),
  overallProgress: integer().notNull().default(0), // percentage 0-100
  startedAt: integer({ mode: 'timestamp' }).notNull(),
  lastActivityAt: integer({ mode: 'timestamp' }).notNull(),
  estimatedCompletionDate: integer({ mode: 'timestamp' }),
  isCompleted: integer({ mode: 'boolean' }).notNull().default(false),
  createdAt: integer({ mode: 'timestamp' }).notNull(),
  updatedAt: integer({ mode: 'timestamp' }).notNull(),
});
