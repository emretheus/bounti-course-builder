import { afterEach, describe, expect, it, vi } from "vitest";
import { sampleCourse } from "../../entities/course";
import { buildFallbackBrief } from "./brief";
import { generateCourseFromBrief } from "./course";

const settings = {
  audienceRole: "Frontline team member",
  difficulty: "new hire",
  language: "English",
  topic: "Teach me how to make a salad",
};

function chatResponse(content: string) {
  return {
    ok: true,
    json: async () => ({ choices: [{ message: { content } }] }),
  } as Response;
}

describe("generateCourseFromBrief", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
  });

  it("repairs schema-invalid output by feeding Zod issues back to the model", async () => {
    vi.stubEnv("VITE_OPENROUTER_API_KEY", "test-key");

    const invalidCourse = { ...sampleCourse, estimatedMinutes: 999 };
    const fetchSpy = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValueOnce(chatResponse(JSON.stringify(invalidCourse)))
      .mockResolvedValueOnce(chatResponse(JSON.stringify(sampleCourse)));

    const course = await generateCourseFromBrief(
      settings,
      buildFallbackBrief(settings),
    );

    expect(course).toEqual(sampleCourse);
    expect(fetchSpy).toHaveBeenCalledTimes(2);

    const repairBody = JSON.parse(
      String(fetchSpy.mock.calls[1]?.[1]?.body),
    ) as { messages: Array<{ content: string }> };
    expect(repairBody.messages[1]?.content).toMatch(/estimatedMinutes/);
  });

  it("returns the course directly when the first attempt is valid", async () => {
    vi.stubEnv("VITE_OPENROUTER_API_KEY", "test-key");

    const fetchSpy = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValueOnce(chatResponse(JSON.stringify(sampleCourse)));

    const course = await generateCourseFromBrief(
      settings,
      buildFallbackBrief(settings),
    );

    expect(course).toEqual(sampleCourse);
    expect(fetchSpy).toHaveBeenCalledTimes(1);
  });
});
