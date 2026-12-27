import { Suspense } from "react";
import Catalog from "../_ui/catalog";
import Restricted from "../_ui/restricted";

export default function Page() {
  return <Suspense fallback={<p>Checking your session…</p>}>
    <Restricted title="Your progress"><Catalog progress/></Restricted>
  </Suspense>;
}
