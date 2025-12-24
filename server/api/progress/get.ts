import { db } from "~~/server/db/db";
import { eq, and } from "drizzle-orm";
import { userProgress } from "~~/server/db/schema";

export default defineEventHandler(async (event) => {
  const query = getQuery(event);
  const { userId, roadmapId } = query;

  const whereConditions = [];

  if (userId) {
    whereConditions.push(eq(userProgress.userId, parseInt(userId as string)));
  }

  if (roadmapId) {
    whereConditions.push(eq(userProgress.roadmapId, parseInt(roadmapId as string)));
  }

  const whereClause = whereConditions.length > 0 ? and(...whereConditions) : undefined;

  const progress = await db.query.userProgress.findMany({
    where: whereClause,
    with: {
      informationBlock: true,
      roadmap: true,
    },
    orderBy: (progress) => [progress.createdAt],
  });

  return progress;
});
