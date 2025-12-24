import { db } from "~~/server/db/db";
import { roadmap } from "~~/server/db/schema";
import { eq } from "drizzle-orm";

export default defineEventHandler(async (event) => {
  const id = parseInt(event.context.params?.id as string);

  const deletedRoadmap = await db.delete(roadmap)
    .where(eq(roadmap.id, id))
    .returning();

  if (deletedRoadmap.length === 0) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Roadmap not found'
    });
  }

  return { success: true, deletedRoadmap: deletedRoadmap[0] };
});
