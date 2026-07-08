import { sampleCourse } from "../../entities/course";
import { enrichBrief, TopicRefusedError } from "./brief";
import { isConfigured } from "./client";
import { generateCourseFromBrief } from "./course";
import { generateHeroImage } from "./heroImage";
import type {
  CourseGenerationSettings,
  GenerateCourseResult,
  GenerationStage,
} from "./prompt";

export type GenerateCourseOptions = {
  onStage?: (stage: GenerationStage) => void;
};

/**
 * Three-stage pipeline:
 * 1. Enrich the raw user topic into a production brief (falls back to a
 *    heuristic brief, never blocks generation).
 * 2. Generate the course from the brief, with one schema-repair retry that
 *    feeds Zod validation issues back to the model.
 * 3. Generate one hero image per course in parallel with stage 2. The image
 *    is returned as a promise so the course is usable immediately; a failed
 *    image resolves to null and the UI keeps its CSS cover art.
 */
export async function generateCourse(
  settings: CourseGenerationSettings,
  options: GenerateCourseOptions = {},
): Promise<GenerateCourseResult> {
  if (!isConfigured()) {
    return {
      course: sampleCourse,
      source: "fallback",
      error:
        "Missing VITE_OPENROUTER_API_KEY. Loaded the sample course so the flow is still reviewable.",
      heroImage: Promise.resolve(null),
    };
  }

  options.onStage?.("brief");

  let brief;
  try {
    ({ brief } = await enrichBrief(settings));
  } catch (error) {
    if (error instanceof TopicRefusedError) {
      return {
        refused: true,
        error: `This topic can't be turned into a workplace training course: ${error.message}`,
      };
    }

    throw error;
  }

  options.onStage?.("course");
  const heroImage = generateHeroImage(brief);

  try {
    const course = await generateCourseFromBrief(settings, brief);

    return { course, source: "ai", brief, heroImage };
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Unexpected error while generating the course.";

    return {
      course: sampleCourse,
      source: "fallback",
      error: `${message} Loaded the sample course so the flow is still reviewable.`,
      brief,
      // The generated image belongs to the failed course, not the sample one.
      heroImage: Promise.resolve(null),
    };
  }
}
