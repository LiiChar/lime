import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core';

export const blockLink = sqliteTable('block_link', {
  id: integer().primaryKey({ autoIncrement: true }),
  fromBlockId: integer().notNull(),
  toBlockId: integer().notNull(),
  linkType: text().notNull(), // 'prerequisite', 'related', 'next_step', 'alternative'
  description: text(),
  isRequired: integer({ mode: 'boolean' }).notNull().default(false),
  createdAt: integer({ mode: 'timestamp' }).notNull(),
});

export const roadmapLink = sqliteTable('roadmap_link', {
  id: integer().primaryKey({ autoIncrement: true }),
  fromRoadmapId: integer().notNull(),
  toRoadmapId: integer().notNull(),
  linkType: text().notNull(), // 'prerequisite', 'follow_up', 'alternative', 'related'
  description: text(),
  createdAt: integer({ mode: 'timestamp' }).notNull(),
});
