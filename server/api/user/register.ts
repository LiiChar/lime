import { db } from "~~/server/db/db";
import { user } from "~~/server/db/schema";
import bcrypt from "bcrypt";

export default defineEventHandler(async (event) => {
  const body = await readBody(event);

  // Check if user already exists
  const existingUser = await db.query.user.findFirst({
    where: (users, { eq, or }) => or(
      eq(users.email, body.email),
      eq(users.username, body.username)
    ),
  });

  if (existingUser) {
    throw createError({
      statusCode: 400,
      statusMessage: 'User with this email or username already exists'
    });
  }

  // Hash password
  const hashedPassword = await bcrypt.hash(body.password, 10);

  const newUser = await db.insert(user).values({
    email: body.email,
    username: body.username,
    passwordHash: hashedPassword,
    firstName: body.firstName,
    lastName: body.lastName,
    bio: body.bio,
    createdAt: new Date(),
    updatedAt: new Date(),
  }).returning();

  // Don't return password hash
  const { passwordHash, ...userWithoutPassword } = newUser[0];

  return userWithoutPassword;
});
