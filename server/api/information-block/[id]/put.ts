import { db } from "~~/server/db/db";
import { informationBlock } from "~~/server/db/schema";
import { eq } from "drizzle-orm";

export default defineEventHandler(async (event) => {
  const id = parseInt(event.context.params?.id as string);
  const body = await readBody(event);

  const updatedBlock = await db.update(informationBlock)
    .set({
      title: body.title,
      content: body.content,
      type: body.type,
      order: body.order,
      estimatedTime: body.estimatedTime,
      resources: body.resources ? JSON.stringify(body.resources) : null,
      updatedAt: new Date(),
    })
    .where(eq(informationBlock.id, id))
    .returning();

  if (updatedBlock.length === 0) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Information block not found'
    });
  }

  return updatedBlock[0];
});
