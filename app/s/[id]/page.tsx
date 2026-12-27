"use client";
import { useCallback, useEffect } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import Editor from "@/app/_ui/editor";
import { api, type Lang, names } from "@/app/_ui/api";
import { Load, Lost } from "@/app/_ui/common";
export default function Shared() {
  const { id } = useParams<{ id: string }>();
  const load = useCallback(() => api.shared(id), [id]);
  return /^[a-f0-9]{12}$/.test(id) ? (
    <Load key={id} load={load}>
      {(source) => <Source {...source} id={id} />}
    </Load>
  ) : (
    <Lost />
  );
}
function Source({
  language,
  code,
  id,
}: {
  language: Lang;
  code: string;
  id: string;
}) {
  const router = useRouter(),
    query = useSearchParams();
  useEffect(() => {
    if (!query.has("lang")) router.replace("/s/" + id + "?lang=" + language);
  }, [router, query, id, language]);
  return (
    <>
      <small>{names[language]}</small>
      <h1>Shared code</h1>
      {!code && <p>This share is empty.</p>}
      <Editor topic={"share-" + id} initial={code} language={language} />
    </>
  );
}
