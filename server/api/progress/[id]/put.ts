import { db } from "~~/server/db/db";
import { userProgress } from "~~/server/db/schema";
import { eq } from "drizzle-orm";

export default defineEventHandler(async (event) => {
  const id = parseInt(event.context.params?.id as string);
  const body = await readBody(event);

  const updatedProgress = await db.update(userProgress)
    .set({
      status: body.status,
      startedAt: body.startedAt ? new Date(body.startedAt) : undefined,
      completedAt: body.completedAt ? new Date(body.completedAt) : undefined,
      notes: body.notes,
      updatedAt: new Date(),
    })
    .where(eq(userProgress.id, id))
    .returning();

  if (updatedProgress.length === 0) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Progress record not found'
    });
  }

  return updatedProgress[0];
});
