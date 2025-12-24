import { db } from "~~/server/db/db";
import { informationBlock } from "~~/server/db/schema";

export default defineEventHandler(async (event) => {
  const body = await readBody(event);

  const newBlock = await db.insert(informationBlock).values({
    roadmapId: body.roadmapId,
    title: body.title,
    content: body.content,
    type: body.type,
    order: body.order,
    estimatedTime: body.estimatedTime,
    resources: body.resources ? JSON.stringify(body.resources) : null,
    createdAt: new Date(),
    updatedAt: new Date(),
  }).returning();

  return newBlock[0];
});
