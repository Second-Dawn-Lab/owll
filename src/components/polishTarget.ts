// Which translation Quality mode may rewrite, and into which language.

export interface PolishState {
  status: string;
  result: string;
  fresh: boolean;
  refining: boolean;
  /** The translation request has returned. */
  complete: boolean;
  resolvedFrom: string | null;
  effectiveTo: string | null;
}

/**
 * The languages of the finished translation on screen, or null when there is nothing to polish yet. The languages are
 * those the request was made with (never the language it pivoted through, never the previous request's).
 */
export function polishTarget(state: PolishState): { from: string; to: string } | null {
  const { status, result, fresh, refining, complete, resolvedFrom, effectiveTo } = state;
  if (status !== "done" || !complete || !fresh || refining || !result.trim()) return null;
  if (!resolvedFrom || !effectiveTo || resolvedFrom === effectiveTo) return null;
  return { from: resolvedFrom, to: effectiveTo };
}
