import { fail } from "@/lib/api";
import { publicLesson } from "@/lib/public-lesson";

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const lesson = publicLesson((await params).id, new URL(req.url).searchParams.get("lang"));
  if (!lesson) return fail("Lesson not found", 404);
  return Response.json(lesson, { headers: { "Cache-Control": "public, max-age=3600" } });
}
