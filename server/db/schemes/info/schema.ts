import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core';

export const info = sqliteTable('info', {
	id: integer().primaryKey({ autoIncrement: true }),
	name: text().notNull(),
	description: text().notNull(),
	tags: text().notNull(),
	price: integer().notNull(),
	createdAt: integer({ mode: 'timestamp' }).notNull(),
});
