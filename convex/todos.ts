import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

export const createTodo = mutation({
  args: {
    title: v.string(),
    dueDate: v.string(),
    order: v.number(),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("todos", {
      ...args,
      status: "active",
    });
  },
});

export const getTodos = query({
  handler: async (ctx) => {
    return await ctx.db
      .query("todos")
      .withIndex("by_order") // use your defined index
      .order("asc") // sort by that index
      .collect();
  },
});

export const updateTodo = mutation({
  args: {
    id: v.id("todos"),
    title: v.optional(v.string()),
    dueDate: v.optional(v.string()),
    status: v.optional(v.union(v.literal("active"), v.literal("completed"))),
    order: v.number(),
  },
  handler: async (ctx, args) => {
    const { id, ...updates } = args;
    await ctx.db.patch(id, updates);
  },
});

export const deleteTodo = mutation({
  args: { id: v.id("todos") },
  handler: async (ctx, args) => {
    await ctx.db.delete(args.id);
  },
});
