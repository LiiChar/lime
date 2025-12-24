import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core';

export const user = sqliteTable('user', {
  id: integer().primaryKey({ autoIncrement: true }),
  email: text().notNull().unique(),
  username: text().notNull().unique(),
  passwordHash: text().notNull(),
  firstName: text(),
  lastName: text(),
  avatar: text(),
  bio: text(),
  isActive: integer({ mode: 'boolean' }).notNull().default(true),
  role: text().notNull().default('user'), // 'user', 'admin', 'moderator'
  createdAt: integer({ mode: 'timestamp' }).notNull(),
  updatedAt: integer({ mode: 'timestamp' }).notNull(),
});

export const userSession = sqliteTable('user_session', {
  id: integer().primaryKey({ autoIncrement: true }),
  userId: integer().notNull(),
  token: text().notNull().unique(),
  expiresAt: integer({ mode: 'timestamp' }).notNull(),
  createdAt: integer({ mode: 'timestamp' }).notNull(),
});
