import type { Lang } from "../content";

type Explanation = {
  meaning: string;
  cause: string;
  hint: string;
  steps: string[];
  avoid: string;
};

export type Challenge = Explanation & {
  goal: string;
  expected: string;
  broken: string;
  fixed: string;
};

type Example = [broken: string, mistake: string, replacement: string, notes?: Partial<Explanation>];

export function challenge(
  goal: string, expected: string, notes: Explanation,
  examples: Partial<Record<Lang, Example>>,
) {
  return (language: Lang): Challenge | undefined => {
    const example = examples[language];
    if (!example) return undefined;
    const [broken, mistake, replacement, details] = example;
    return { goal, expected, ...notes, ...details, broken, fixed: broken.replace(mistake, replacement) };
  };
}
