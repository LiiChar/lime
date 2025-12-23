CREATE TABLE `info` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`name` text NOT NULL,
	`description` text NOT NULL,
	`tags` text NOT NULL,
	`price` integer NOT NULL,
	`createdAt` integer NOT NULL
);
