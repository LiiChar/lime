import { relations } from "drizzle-orm";
import { informationBlock } from "./schemes/info/schema";
import { roadmap } from "./schemes/roadmap.ts/schema";
import { user, userSession } from "./schemes/user/schema";
import { userProgress, roadmapProgress } from "./schemes/progress/schema";
import { quiz, question, quizAttempt, questionResponse } from "./schemes/quiz/schema";
import { blockLink, roadmapLink } from "./schemes/link/schema";

// Relations
export const roadmapRelations = relations(roadmap, ({ many, one }) => ({
  author: one(user, {
    fields: [roadmap.authorId],
    references: [user.id],
  }),
  informationBlocks: many(informationBlock),
  progress: many(roadmapProgress),
  quizzes: many(quiz),
  links: many(roadmapLink),
}));

export const informationBlockRelations = relations(informationBlock, ({ one, many }) => ({
  roadmap: one(roadmap, {
    fields: [informationBlock.roadmapId],
    references: [roadmap.id],
  }),
  progress: many(userProgress),
  quizzes: many(quiz),
  links: many(blockLink),
}));

export const userRelations = relations(user, ({ many }) => ({
  roadmaps: many(roadmap),
  sessions: many(userSession),
  progress: many(userProgress),
  roadmapProgress: many(roadmapProgress),
  quizAttempts: many(quizAttempt),
}));

export const userSessionRelations = relations(userSession, ({ one }) => ({
  user: one(user, {
    fields: [userSession.userId],
    references: [user.id],
  }),
}));

export const userProgressRelations = relations(userProgress, ({ one }) => ({
  user: one(user, {
    fields: [userProgress.userId],
    references: [user.id],
  }),
  roadmap: one(roadmap, {
    fields: [userProgress.roadmapId],
    references: [roadmap.id],
  }),
  informationBlock: one(informationBlock, {
    fields: [userProgress.informationBlockId],
    references: [informationBlock.id],
  }),
}));

export const roadmapProgressRelations = relations(roadmapProgress, ({ one }) => ({
  user: one(user, {
    fields: [roadmapProgress.userId],
    references: [user.id],
  }),
  roadmap: one(roadmap, {
    fields: [roadmapProgress.roadmapId],
    references: [roadmap.id],
  }),
}));

export const quizRelations = relations(quiz, ({ one, many }) => ({
  roadmap: one(roadmap, {
    fields: [quiz.roadmapId],
    references: [roadmap.id],
  }),
  informationBlock: one(informationBlock, {
    fields: [quiz.informationBlockId],
    references: [informationBlock.id],
  }),
  questions: many(question),
  attempts: many(quizAttempt),
}));

export const questionRelations = relations(question, ({ one, many }) => ({
  quiz: one(quiz, {
    fields: [question.quizId],
    references: [quiz.id],
  }),
  responses: many(questionResponse),
}));

export const quizAttemptRelations = relations(quizAttempt, ({ one, many }) => ({
  user: one(user, {
    fields: [quizAttempt.userId],
    references: [user.id],
  }),
  quiz: one(quiz, {
    fields: [quizAttempt.quizId],
    references: [quiz.id],
  }),
  responses: many(questionResponse),
}));

export const questionResponseRelations = relations(questionResponse, ({ one }) => ({
  attempt: one(quizAttempt, {
    fields: [questionResponse.attemptId],
    references: [quizAttempt.id],
  }),
  question: one(question, {
    fields: [questionResponse.questionId],
    references: [question.id],
  }),
}));

export const blockLinkRelations = relations(blockLink, ({ one }) => ({
  fromBlock: one(informationBlock, {
    fields: [blockLink.fromBlockId],
    references: [informationBlock.id],
  }),
  toBlock: one(informationBlock, {
    fields: [blockLink.toBlockId],
    references: [informationBlock.id],
  }),
}));

export const roadmapLinkRelations = relations(roadmapLink, ({ one }) => ({
  fromRoadmap: one(roadmap, {
    fields: [roadmapLink.fromRoadmapId],
    references: [roadmap.id],
  }),
  toRoadmap: one(roadmap, {
    fields: [roadmapLink.toRoadmapId],
    references: [roadmap.id],
  }),
}));

export {
  informationBlock,
  roadmap,
  user,
  userSession,
  userProgress,
  roadmapProgress,
  quiz,
  question,
  quizAttempt,
  questionResponse,
  blockLink,
  roadmapLink,
}
