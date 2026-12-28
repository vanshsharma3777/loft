import { cacheLife } from "next/cache";
import { track } from "@/lib/tracks";
import Catalog from "../_ui/catalog";

export default async function Page() {
  "use cache";
  cacheLife("hours");
  return <Catalog tracks={{
    python: track("python"), go: track("go"), java: track("java"), rust: track("rust"),
  }} />;
}
