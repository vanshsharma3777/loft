CREATE TABLE "visits" (
	"id" text PRIMARY KEY NOT NULL,
	"visitor" text NOT NULL,
	"started_at" timestamp with time zone DEFAULT now() NOT NULL,
	"last_seen" timestamp with time zone DEFAULT now() NOT NULL
);
