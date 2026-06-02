import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

export const submit = mutation({
  args: {
    reporterName: v.optional(v.string()),
    reporterEmail: v.optional(v.string()),
    chapter: v.optional(v.string()),
    page: v.optional(v.number()),
    description: v.string(),
  },
  handler: async (ctx, args) => {
    await ctx.db.insert("errataReports", {
      ...args,
      status: "pending",
      createdAt: Date.now(),
    });
    return { success: true };
  },
});

export const list = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("errataReports").order("desc").collect();
  },
});
