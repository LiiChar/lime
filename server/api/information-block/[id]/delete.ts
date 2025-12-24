import { db } from "~~/server/db/db";
import { informationBlock } from "~~/server/db/schema";
import { eq } from "drizzle-orm";

export default defineEventHandler(async (event) => {
  const id = parseInt(event.context.params?.id as string);

  const deletedBlock = await db.delete(informationBlock)
    .where(eq(informationBlock.id, id))
    .returning();

  if (deletedBlock.length === 0) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Information block not found'
    });
  }

  return { success: true, deletedBlock: deletedBlock[0] };
});
