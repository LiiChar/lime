import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core';

export const informationBlock = sqliteTable('information_block', {
	id: integer().primaryKey({ autoIncrement: true }),
	roadmapId: integer().notNull(),
	title: text().notNull(),
	content: text().notNull(),
	type: text().notNull(), // 'optional', 'recommended', 'mandatory', 'for_reference'
	order: integer().notNull(),
	estimatedTime: integer(), // in minutes
	resources: text(), // JSON string of resource links
	createdAt: integer({ mode: 'timestamp' }).notNull(),
	updatedAt: integer({ mode: 'timestamp' }).notNull(),
});
