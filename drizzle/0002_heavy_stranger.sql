CREATE TABLE "runner_rate_limit" (
	"bucket" text PRIMARY KEY NOT NULL,
	"hits" jsonb DEFAULT '[]'::jsonb NOT NULL
);
