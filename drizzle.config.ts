import type { Config } from 'drizzle-kit';

export default {
	schema: './server/db/schema.ts',
	out: './server/db/drizzle',
	dialect: 'sqlite',
	dbCredentials: {
		url: './server/db/sqlite.db',
	},
} satisfies Config;
