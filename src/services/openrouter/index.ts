export {
  courseBriefSchema,
  enrichBrief,
  buildFallbackBrief,
  TopicRefusedError,
} from "./brief";
export type { CourseBrief } from "./brief";
export { chatCompletion, isConfigured, OpenRouterError } from "./client";
export { generateCourseFromBrief } from "./course";
export { generateCourse } from "./generateCourse";
export type { GenerateCourseOptions } from "./generateCourse";
export { generateHeroImage } from "./heroImage";
export { extractJsonObject } from "./json";
export { buildCoursePrompt, buildRepairPrompt, buildSystemPrompt } from "./prompt";
export type {
  CourseGenerationSettings,
  GenerateCourseResult,
  GenerationStage,
} from "./prompt";
