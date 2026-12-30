import { describe, expect, it } from "vitest";
import { polishTarget } from "./polishTarget";

const done = { status: "done", result: "Vielen Dank.", fresh: true, refining: false, complete: true, resolvedFrom: "uk", effectiveTo: "de" };

describe("which translation is polished", () => {
  it("a finished one, into the language it was translated into", () => {
    expect(polishTarget(done)).toEqual({ from: "uk", to: "de" });
  });
  it("not one shown by a progress event: its languages are still those of the previous request", () => {
    // uk -> en was translated before; the German text of the new request has arrived but the request has not returned.
    expect(polishTarget({ ...done, complete: false, effectiveTo: "en" })).toBeNull();
  });
  it("nothing while translating, refining, stale or in the same language", () => {
    expect(polishTarget({ ...done, status: "translating" })).toBeNull();
    expect(polishTarget({ ...done, refining: true })).toBeNull();
    expect(polishTarget({ ...done, fresh: false })).toBeNull();
    expect(polishTarget({ ...done, result: " " })).toBeNull();
    expect(polishTarget({ ...done, effectiveTo: "uk" })).toBeNull();
    expect(polishTarget({ ...done, effectiveTo: null })).toBeNull();
  });
});
