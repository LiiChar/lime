import { db } from "~~/server/db/db";
import { roadmap } from "~~/server/db/schema";

export default defineEventHandler(async (event) => {
  const body = await readBody(event);

  const newRoadmap = await db.insert(roadmap).values({
    title: body.title,
    description: body.description,
    category: body.category,
    difficulty: body.difficulty,
    estimatedDuration: body.estimatedDuration,
    isPublic: body.isPublic ?? true,
    authorId: body.authorId,
    tags: body.tags ? JSON.stringify(body.tags) : null,
    createdAt: new Date(),
    updatedAt: new Date(),
  }).returning();

  return newRoadmap[0];
});
