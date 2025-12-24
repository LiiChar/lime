import { db } from "~~/server/db/db";

export default defineEventHandler(async () => {
  const informationBlocks = await db.query.informationBlock.findMany();
	return informationBlocks;
});
