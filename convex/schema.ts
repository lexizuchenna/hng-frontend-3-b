import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  todos: defineTable({
    title: v.string(),
    dueDate: v.string(),
    status: v.union(v.literal("active"), v.literal("completed")),
    order: v.number(),
  }).index("by_order", ["order"]),
});
