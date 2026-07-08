import { describe, expect, it } from "vitest";
import { extractJsonObject } from "./json";

describe("extractJsonObject", () => {
  it("parses plain JSON", () => {
    expect(extractJsonObject('{"title":"Course"}')).toEqual({
      title: "Course",
    });
  });

  it("parses fenced JSON", () => {
    expect(
      extractJsonObject('```json\n{"title":"Course"}\n```'),
    ).toEqual({ title: "Course" });
  });

  it("extracts JSON from extra prose", () => {
    expect(
      extractJsonObject('Here is the result:\n{"title":"Course"}\nThanks'),
    ).toEqual({ title: "Course" });
  });

  it("throws when there is no JSON object", () => {
    expect(() => extractJsonObject("no json here")).toThrow(/JSON object/);
  });
});
