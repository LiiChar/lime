import { db } from "~~/server/db/db";
import { userSession } from "~~/server/db/schema";
import bcrypt from "bcrypt";
import { randomBytes } from "crypto";

export default defineEventHandler(async (event) => {
  const body = await readBody(event);

  // Find user by email or username
  const foundUser = await db.query.user.findFirst({
    where: (users, { eq, or }) => or(
      eq(users.email, body.login),
      eq(users.username, body.login)
    ),
  });

  if (!foundUser) {
    throw createError({
      statusCode: 401,
      statusMessage: 'Invalid credentials'
    });
  }

  // Verify password
  const isValidPassword = await bcrypt.compare(body.password, foundUser.passwordHash);
  if (!isValidPassword) {
    throw createError({
      statusCode: 401,
      statusMessage: 'Invalid credentials'
    });
  }

  // Check if user is active
  if (!foundUser.isActive) {
    throw createError({
      statusCode: 403,
      statusMessage: 'Account is deactivated'
    });
  }

  // Generate session token
  const token = randomBytes(32).toString('hex');
  const expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000); // 30 days

  await db.insert(userSession).values({
    userId: foundUser.id,
    token,
    expiresAt,
    createdAt: new Date(),
  });

  // Don't return password hash
  const { passwordHash, ...userWithoutPassword } = foundUser;

  return {
    user: userWithoutPassword,
    token,
    expiresAt,
  };
});
