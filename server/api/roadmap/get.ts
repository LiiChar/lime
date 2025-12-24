import { eq, and } from 'drizzle-orm';
import { db } from '~~/server/db/db';
import { roadmap } from '~~/server/db/schema';

export default defineEventHandler(async event => {
	const query = getQuery(event);
	const { id, authorId, isPublic, category } = query;

	const whereConditions = [];

	if (id) {
		whereConditions.push(eq(roadmap.id, parseInt(id as string)));
	}

	if (authorId) {
		whereConditions.push(eq(roadmap.authorId, parseInt(authorId as string)));
	}

	if (isPublic !== undefined) {
		whereConditions.push(eq(roadmap.isPublic, isPublic === 'true'));
	}

	if (category) {
		whereConditions.push(eq(roadmap.category, category as string));
	}

	const whereClause =
		whereConditions.length > 0 ? and(...whereConditions) : undefined;

	const roadmaps = await db.query.roadmap.findMany({
		where: whereClause,
		with: {
			informationBlocks: true,
		},
	});

	return roadmaps;
});
