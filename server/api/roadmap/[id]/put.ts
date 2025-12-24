import { db } from "~~/server/db/db";
import { roadmap } from "~~/server/db/schema";
import { eq } from "drizzle-orm";

export default defineEventHandler(async (event) => {
  const id = parseInt(event.context.params?.id as string);
  const body = await readBody(event);

  const updatedRoadmap = await db.update(roadmap)
    .set({
      title: body.title,
      description: body.description,
      category: body.category,
      difficulty: body.difficulty,
      estimatedDuration: body.estimatedDuration,
      isPublic: body.isPublic,
      tags: body.tags ? JSON.stringify(body.tags) : null,
      updatedAt: new Date(),
    })
    .where(eq(roadmap.id, id))
    .returning();

  if (updatedRoadmap.length === 0) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Roadmap not found'
    });
  }

  return updatedRoadmap[0];
});
