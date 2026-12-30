// What the result pane shows once the model has rewritten the fast translation.

export interface RewriteInfo {
  text: string;
  /** Sentences the model's answer was not used for (the fast translation stays there). */
  kept: number;
  /** All sentences of the text. */
  sentences: number;
  /** Sentences the model changed. */
  changed: number;
}

export interface RewriteView {
  // A rewrite exists: the "Fast version" toggle is offered.
  hasRewrite: boolean;
  // The rewrite is shown (the "Polished" marker, its glossary highlight).
  polished: boolean;
  // The rewrite is shown, but some sentences in it are still the fast translation: it is marked "Partly polished".
  partly: boolean;
  // Every answer that would have changed something was turned down: the fast translation is shown, "Not polished".
  rejected: boolean;
  // A rewrite exists but the user asked for the fast translation.
  fastShown: boolean;
}

/**
 * A rewrite counts when the model's answer was used for at least one sentence, also when it came out the same as the fast
 * translation: a sentence with a glossary term is often already right ("Die Eulen jagen ...") and is still polished, with its
 * marker, its toggle and its glossary highlight. When answers were turned down and nothing else changed, there is no rewrite.
 */
export function rewriteView(rewrite: RewriteInfo | null, showFast: boolean): RewriteView {
  const kept = rewrite?.kept ?? 0;
  const hasRewrite = !!rewrite && (kept === 0 || (kept < rewrite.sentences && rewrite.changed > 0));
  const shown = hasRewrite && !showFast;
  return { hasRewrite, polished: shown, partly: shown && kept > 0, rejected: !hasRewrite && kept > 0, fastShown: hasRewrite && showFast };
}
