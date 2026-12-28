import Loader from "../../_ui/components/Loader";
import { Suspense } from "react";
import Restricted from "@/app/_ui/restricted";
import Combined from "./combined";

export default function Page() {
  return <Suspense fallback={<Loader size="page" label="Checking your session…" />}>
    <Restricted title="Combined exercise"><Combined/></Restricted>
  </Suspense>;
}
