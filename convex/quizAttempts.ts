import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

export const save = mutation({
  args: {
    sessionId: v.string(),
    quizType: v.string(),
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
  },
  handler: async (ctx, args) => {
    await ctx.db.insert("quizAttempts", {
      ...args,
      completedAt: Date.now(),
    });
    return { success: true };
  },
});

export const getBySession = query({
  args: { sessionId: v.string() },
  handler: async (ctx, { sessionId }) => {
    return await ctx.db
      .query("quizAttempts")
      .filter((q) => q.eq(q.field("sessionId"), sessionId))
      .order("desc")
      .collect();
  },
});
