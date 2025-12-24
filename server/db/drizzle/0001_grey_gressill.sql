ALTER TABLE `info` RENAME TO `block_link`;--> statement-breakpoint
CREATE TABLE `information_block` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`roadmapId` integer NOT NULL,
	`title` text NOT NULL,
	`content` text NOT NULL,
	`type` text NOT NULL,
	`order` integer NOT NULL,
	`estimatedTime` integer,
	`resources` text,
	`createdAt` integer NOT NULL,
	`updatedAt` integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE `question` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`quizId` integer NOT NULL,
	`questionText` text NOT NULL,
	`questionType` text NOT NULL,
	`options` text,
	`correctAnswer` text NOT NULL,
	`explanation` text,
	`points` integer DEFAULT 1 NOT NULL,
	`order` integer NOT NULL,
	`createdAt` integer NOT NULL,
	`updatedAt` integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE `question_response` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`attemptId` integer NOT NULL,
	`questionId` integer NOT NULL,
	`userAnswer` text NOT NULL,
	`isCorrect` integer,
	`pointsEarned` integer DEFAULT 0 NOT NULL,
	`timeSpent` integer,
	`createdAt` integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE `quiz` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`roadmapId` integer NOT NULL,
	`informationBlockId` integer NOT NULL,
	`title` text NOT NULL,
	`description` text,
	`isRequired` integer DEFAULT true NOT NULL,
	`passingScore` integer DEFAULT 70 NOT NULL,
	`timeLimit` integer,
	`createdAt` integer NOT NULL,
	`updatedAt` integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE `quiz_attempt` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`userId` integer NOT NULL,
	`quizId` integer NOT NULL,
	`startedAt` integer NOT NULL,
	`completedAt` integer,
	`score` integer,
	`isPassed` integer,
	`timeSpent` integer,
	`createdAt` integer NOT NULL,
	`updatedAt` integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE `roadmap` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`title` text NOT NULL,
	`description` text NOT NULL,
	`category` text NOT NULL,
	`difficulty` text NOT NULL,
	`estimatedDuration` integer,
	`isPublic` integer DEFAULT true NOT NULL,
	`authorId` integer NOT NULL,
	`tags` text,
	`createdAt` integer NOT NULL,
	`updatedAt` integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE `roadmap_link` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`fromRoadmapId` integer NOT NULL,
	`toRoadmapId` integer NOT NULL,
	`linkType` text NOT NULL,
	`description` text,
	`createdAt` integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE `roadmap_progress` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`userId` integer NOT NULL,
	`roadmapId` integer NOT NULL,
	`overallProgress` integer DEFAULT 0 NOT NULL,
	`startedAt` integer NOT NULL,
	`lastActivityAt` integer NOT NULL,
	`estimatedCompletionDate` integer,
	`isCompleted` integer DEFAULT false NOT NULL,
	`createdAt` integer NOT NULL,
	`updatedAt` integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE `user` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`email` text NOT NULL,
	`username` text NOT NULL,
	`passwordHash` text NOT NULL,
	`firstName` text,
	`lastName` text,
	`avatar` text,
	`bio` text,
	`isActive` integer DEFAULT true NOT NULL,
	`role` text DEFAULT 'user' NOT NULL,
	`createdAt` integer NOT NULL,
	`updatedAt` integer NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `user_email_unique` ON `user` (`email`);--> statement-breakpoint
CREATE UNIQUE INDEX `user_username_unique` ON `user` (`username`);--> statement-breakpoint
CREATE TABLE `user_progress` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`userId` integer NOT NULL,
	`roadmapId` integer NOT NULL,
	`informationBlockId` integer NOT NULL,
	`status` text DEFAULT 'not_started' NOT NULL,
	`startedAt` integer,
	`completedAt` integer,
	`notes` text,
	`createdAt` integer NOT NULL,
	`updatedAt` integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE `user_session` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`userId` integer NOT NULL,
	`token` text NOT NULL,
	`expiresAt` integer NOT NULL,
	`createdAt` integer NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `user_session_token_unique` ON `user_session` (`token`);--> statement-breakpoint
PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_block_link` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`fromBlockId` integer NOT NULL,
	`toBlockId` integer NOT NULL,
	`linkType` text NOT NULL,
	`description` text,
	`isRequired` integer DEFAULT false NOT NULL,
	`createdAt` integer NOT NULL
);
--> statement-breakpoint
INSERT INTO `__new_block_link`("id", "fromBlockId", "toBlockId", "linkType", "description", "isRequired", "createdAt") SELECT "id", "fromBlockId", "toBlockId", "linkType", "description", "isRequired", "createdAt" FROM `block_link`;--> statement-breakpoint
DROP TABLE `block_link`;--> statement-breakpoint
ALTER TABLE `__new_block_link` RENAME TO `block_link`;--> statement-breakpoint
PRAGMA foreign_keys=ON;