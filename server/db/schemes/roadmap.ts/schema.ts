import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core';

export const roadmap = sqliteTable('roadmap', {
  id: integer().primaryKey({ autoIncrement: true }),
  title: text().notNull(),
  description: text().notNull(),
  category: text().notNull(),
  difficulty: text().notNull(), // 'beginner', 'intermediate', 'advanced'
  estimatedDuration: integer(), // in weeks
  isPublic: integer({ mode: 'boolean' }).notNull().default(true),
  authorId: integer().notNull(),
  tags: text(), // JSON string of tags
  createdAt: integer({ mode: 'timestamp' }).notNull(),
  updatedAt: integer({ mode: 'timestamp' }).notNull(),
});
