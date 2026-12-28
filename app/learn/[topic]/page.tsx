import Loader from "../../_ui/components/Loader";
import { Suspense } from "react";
import LessonPage from "@/app/_ui/lesson";
import { lessonLinks } from "@/lib/tracks";

type Props = PageProps<"/learn/[topic]">;

async function Lesson({ params }: Props) {
  const { topic } = await params;
  // The language can change client-side. Keep the registry and answers on the server.
  return <LessonPage links={{
    java: lessonLinks("java", topic),
    python: lessonLinks("python", topic),
    go: lessonLinks("go", topic),
    rust: lessonLinks("rust", topic),
  }} />;
}

export default function Page(props: Props) {
  return <Suspense fallback={<Loader size="page" label="Loading lesson…" />}><Lesson {...props} /></Suspense>;
}
