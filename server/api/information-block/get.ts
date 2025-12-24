import { db } from "~~/server/db/db";
import { eq, and } from "drizzle-orm";
import { informationBlock } from "~~/server/db/schema";

export default defineEventHandler(async (event) => {
  const query = getQuery(event);
  const { id, roadmapId, type } = query;

  const whereConditions = [];

  if (id) {
    whereConditions.push(eq(informationBlock.id, parseInt(id as string)));
  }

  if (roadmapId) {
    whereConditions.push(eq(informationBlock.roadmapId, parseInt(roadmapId as string)));
  }

  if (type) {
    whereConditions.push(eq(informationBlock.type, type as string));
  }

  const whereClause = whereConditions.length > 0 ? and(...whereConditions) : undefined;

  const blocks = await db.query.informationBlock.findMany({
    where: whereClause,
    orderBy: (blocks) => [blocks.order],
  });

  return blocks;
});
