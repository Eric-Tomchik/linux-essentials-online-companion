import { authTables } from "@convex-dev/auth/server";
import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

const schema = defineSchema({
  ...authTables,

  errataReports: defineTable({
    reporterName: v.optional(v.string()),
    reporterEmail: v.optional(v.string()),
    chapter: v.optional(v.string()),
    page: v.optional(v.number()),
    description: v.string(),
    status: v.string(), // "pending" | "reviewed" | "fixed"
    createdAt: v.number(),
  }),

  quizAttempts: defineTable({
    sessionId: v.string(),
    quizType: v.string(), // "chapter" | "practice-exam-1" | "practice-exam-2"
    chapterNumber: v.optional(v.number()),
    score: v.number(),
    totalQuestions: v.number(),
    answers: v.array(
      v.object({
        questionIndex: v.number(),
        selectedAnswer: v.string(),
        correctAnswer: v.string(),
        isCorrect: v.boolean(),
      }),
    ),
    completedAt: v.number(),
  }),

  terminalSessions: defineTable({
    sessionId: v.string(),
    filesystem: v.string(), // JSON stringified filesystem state
    history: v.array(v.string()),
    lastActive: v.number(),
  }),
});

export default schema;
