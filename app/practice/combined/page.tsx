import { Suspense } from "react";
import Restricted from "@/app/_ui/restricted";
import Combined from "./combined";

export default function Page() {
  return <Suspense fallback={<p>Checking your session…</p>}>
    <Restricted title="Combined exercise"><Combined/></Restricted>
  </Suspense>;
}
