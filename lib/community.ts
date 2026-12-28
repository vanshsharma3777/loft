import { z } from "zod";
import { body, fail } from "./api";
import { LANGS } from "./content";
import { db } from "./db";
import { currentUser } from "./identity";
import { consume, guarded } from "./rate-limit";
import { feedback, topicRequests } from "./schema";

// This field is hidden from people and must stay empty.
const website = z.literal("").optional();
const message = z.strictObject({
  website,
  message: z.string().trim().min(5).max(2000).refine(value => !value.includes("\0")),
});
const request = z.strictObject({
  website,
  language: z.enum(LANGS),
  topic: z.string().trim().min(2).max(100).refine(value => !value.includes("\0") && !/[\r\n]/.test(value)),
});

export function submission(kind: "feedback" | "topic-requests") {
  return guarded(async req => {
    if (req.headers.get("sec-fetch-site") === "cross-site") return fail("Use the form on Loft.", 403);
    if (req.headers.get("content-type")?.split(";")[0].trim() !== "application/json")
      return fail("Expected JSON.", 415);
    const input = await body(req, kind === "feedback" ? message : request);
    if (!input) return fail(kind === "feedback"
      ? "Enter a message of 5 to 2,000 characters."
      : "Choose a language and enter a topic of 2 to 100 characters.");
    const userId = (await currentUser())?.id ?? null;
    await consume(req, userId, kind);
    if ("message" in input) {
      await db.insert(feedback).values({ userId, message: input.message });
    } else {
      await db.insert(topicRequests).values({ userId, language: input.language, topic: input.topic });
    }
    return Response.json({ ok: true }, { status: 201 });
  });
}
