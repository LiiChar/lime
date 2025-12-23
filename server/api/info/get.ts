import { db } from "~~/server/db/db";

export default defineEventHandler(async () => {
  const info = await db.query.info.findMany();
	return info;
});
