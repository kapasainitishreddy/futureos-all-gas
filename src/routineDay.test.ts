import { describe, expect, it } from "vitest";
import { currentDay, localDayKey, maxHorizon } from "./routineDay";
import { openaiText } from "../convex/openaiText";

describe("routine day", () => {
  it("uses the local calendar date", () => {
    expect(localDayKey(new Date(2026, 0, 5, 23, 59))).toBe("2026-01-05");
    expect(localDayKey(new Date(2026, 0, 6, 0, 1))).toBe("2026-01-06");
  });
  it("starts at day one and does not advance when today is logged", () => {
    expect(currentDay(75, null, false)).toBe(1);
    expect(currentDay(75, { done: 1 }, true)).toBe(1);
    expect(currentDay(75, { done: 1 }, false)).toBe(2);
    expect(currentDay(21, { done: 30 }, false)).toBe(21);
  });
  it("keeps the horizon inside the routine", () => {
    expect(maxHorizon(75, 1)).toBe(74);
    expect(maxHorizon(21, 20)).toBe(1);
    expect(maxHorizon(21, 21)).toBe(1);
    expect(maxHorizon(365, 1)).toBe(75);
  });
});

describe("openaiText", () => {
  it("reads text from a raw REST response, which has no output_text", () => {
    expect(openaiText({ output: [{ type: "reasoning" }, { type: "message", content: [{ type: "output_text", text: "Hello " }, { type: "output_text", text: "you" }] }] })).toBe("Hello you");
  });
  it("returns nothing for refusals and malformed bodies so callers fall back", () => {
    expect(openaiText({ output: [{ content: [{ type: "refusal", refusal: "no" }] }] })).toBe("");
    expect(openaiText({})).toBe("");
    expect(openaiText(null)).toBe("");
  });
});
