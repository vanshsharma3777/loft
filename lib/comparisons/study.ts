import type { Lang, Topic } from "../content";

export type Snippet = { code: string; mark: string[] };
export type Study = {
  languages: [Lang, Lang];
  code: [NonNullable<Topic["code"][Lang]>, NonNullable<Topic["code"][Lang]>];
  steps: {
    title: string;
    snippets: [Snippet, Snippet];
    difference: string;
    why: string;
    same: string;
    trace?: string;
  }[];
  summary: [string, string, string][];
};
