CREATE TABLE "activity_day" (
	"user_id" text NOT NULL,
	"day" date NOT NULL,
	"time_zone" text NOT NULL,
	CONSTRAINT "activity_day_user_id_day_pk" PRIMARY KEY("user_id","day")
);
--> statement-breakpoint
CREATE TABLE "lesson_resume" (
	"user_id" text NOT NULL,
	"language" "language" NOT NULL,
	"topic" text NOT NULL,
	CONSTRAINT "lesson_resume_user_id_language_pk" PRIMARY KEY("user_id","language")
);
--> statement-breakpoint
ALTER TABLE "topic_progress" ADD COLUMN "marked_at" timestamp with time zone;--> statement-breakpoint
ALTER TABLE "topic_progress" ADD COLUMN "verified_at" timestamp with time zone;--> statement-breakpoint
ALTER TABLE "activity_day" ADD CONSTRAINT "activity_day_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "lesson_resume" ADD CONSTRAINT "lesson_resume_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;
--> statement-breakpoint
-- Every row before this migration represented a completed lesson.
UPDATE "topic_progress"
SET "verified_at" = CASE WHEN "verified" THEN "updated_at" END,
    "marked_at" = CASE WHEN NOT "verified" THEN "created_at" END;
