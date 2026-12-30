import { sql } from "drizzle-orm";
import {
  boolean, check, date, index, integer, jsonb, pgEnum, pgTable, primaryKey,
  text, timestamp, uniqueIndex, uuid,
} from "drizzle-orm/pg-core";

const dates = () => ({
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow().$onUpdate(() => new Date()),
});
const owner = () => text("user_id").references(() => user.id, { onDelete: "cascade" });

export const user = pgTable("user", {
  id: text().primaryKey(),
  name: text().notNull(),
  email: text().notNull().unique(),
  emailVerified: boolean("email_verified").default(false).notNull(),
  image: text(),
  ...dates(),
});
export const session = pgTable("session", {
  id: text().primaryKey(),
  userId: owner().notNull(),
  token: text().notNull().unique(),
  expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
  ipAddress: text("ip_address"),
  userAgent: text("user_agent"),
  ...dates(),
}, t => [index("session_user_idx").on(t.userId)]);

export const account = pgTable("account", {
  id: text().primaryKey(),
  userId: owner().notNull(),
  providerId: text("provider_id").notNull(),
  accountId: text("account_id").notNull(),
  accessToken: text("access_token"),
  refreshToken: text("refresh_token"),
  idToken: text("id_token"),
  accessTokenExpiresAt: timestamp("access_token_expires_at", { withTimezone: true }),
  refreshTokenExpiresAt: timestamp("refresh_token_expires_at", { withTimezone: true }),
  scope: text(),
  password: text(),
  ...dates(),
}, t => [uniqueIndex("account_provider_idx").on(t.providerId, t.accountId), index("account_user_idx").on(t.userId)]);

export const verification = pgTable("verification", {
  id: text().primaryKey(),
  identifier: text().notNull(),
  value: text().notNull(),
  expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
  ...dates(),
}, t => [index("verification_identifier_idx").on(t.identifier)]);

export const language = pgEnum("language", ["python", "go", "rust", "java", "cpp"]);
export const preferences = pgTable("user_preference", {
  userId: owner().primaryKey(),
  language: language().default("python").notNull(),
  ...dates(),
});

export const progress = pgTable("topic_progress", {
  userId: owner().notNull(),
  language: language().notNull(),
  topic: text().notNull(),
  markedAt: timestamp("marked_at", { withTimezone: true }),
  verifiedAt: timestamp("verified_at", { withTimezone: true }),
  // Retained for compatibility with the original migration. Read verifiedAt for progress.
  verified: boolean().default(false).notNull(),
  ...dates(),
}, t => [primaryKey({ columns: [t.userId, t.language, t.topic] })]);

// Visitors have opaque server-issued keys. Only accounts can own topic progress.
const activity = () => ({
  actor: text().notNull(),
  userId: owner(),
  language: language().notNull(),
  topic: text().notNull(),
  ...dates(),
});
export const attempts = pgTable("exercise_attempt", {
  ...activity(),
  left: integer("chances_left").notNull().default(3),
  outcome: text({ enum: ["open", "solved", "gave-up", "exhausted"] }).notNull().default("open"),
  pending: text(),
}, t => [
  primaryKey({ columns: [t.actor, t.language, t.topic] }),
  check("valid_chances", sql`${t.left} between 0 and 3`),
]);

export const reviews = pgTable("review_schedule", {
  ...activity(),
  box: integer().notNull(),
  due: timestamp({ withTimezone: true }).notNull(),
}, t => [
  primaryKey({ columns: [t.actor, t.language, t.topic] }),
  index("reviews_due_idx").on(t.userId, t.language, t.due),
]);

export const shares = pgTable("share", {
  id: text().primaryKey(),
  userId: text("user_id").references(() => user.id, { onDelete: "set null" }),
  language: language().notNull(),
  code: text().notNull(),
  visual: jsonb().$type<Record<string, unknown>>(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

// Old UUIDs have no trusted account or language. Preserve the original data
// without granting those identifiers access to authenticated progress.
export const legacyProfiles = pgTable("legacy_profile", {
  id: text().primaryKey(),
  done: jsonb().$type<string[]>().notNull(),
  review: jsonb().$type<Record<string, { box: number; due: number }>>().notNull(),
});

export const activityDays = pgTable("activity_day", {
  userId: owner().notNull(),
  day: date("day").notNull(),
  timeZone: text("time_zone").notNull(),
}, t => [primaryKey({ columns: [t.userId, t.day] })]);

export const resume = pgTable("lesson_resume", {
  userId: owner().notNull(),
  language: language().notNull(),
  topic: text().notNull(),
}, t => [primaryKey({ columns: [t.userId, t.language] })]);

// Keep only the most recent minute of timestamps when a bucket is used.
export const rateLimits = pgTable("runner_rate_limit", {
  bucket: text().primaryKey(),
  hits: jsonb().$type<number[]>().notNull().default([]),
});

const submissionFields = () => ({
  id: uuid("id").primaryKey().defaultRandom(),
  userId: text("user_id").references(() => user.id, { onDelete: "set null" }),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const feedback = pgTable("feedback", {
  ...submissionFields(),
  message: text().notNull(),
}, t => [check("feedback_length", sql`char_length(trim(${t.message})) between 5 and 2000`)]);

export const topicRequests = pgTable("topic_request", {
  ...submissionFields(),
  language: language().notNull(),
  topic: text().notNull(),
}, t => [check("topic_length", sql`char_length(trim(${t.topic})) between 2 and 100`)]);


export const visits = pgTable("visits", {
  id: text("id").primaryKey(),           // one per browser tab
  visitor: text("visitor").notNull(),    // one per browser
  startedAt: timestamp("started_at", { withTimezone: true }).notNull().defaultNow(),
  lastSeen: timestamp("last_seen", { withTimezone: true }).notNull().defaultNow(),
});
