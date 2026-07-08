import { ZodError } from "zod";
import { parseCourse, type Course } from "../../entities/course";
import type { CourseBrief } from "./brief";
import { chatCompletion, type ChatMessage } from "./client";
import { extractJsonObject } from "./json";
import {
  buildCoursePrompt,
  buildRepairPrompt,
  buildSystemPrompt,
  type CourseGenerationSettings,
} from "./prompt";

function formatZodIssues(error: ZodError): string[] {
  return error.issues
    .slice(0, 10)
    .map((issue) => `${issue.path.join(".") || "(root)"}: ${issue.message}`);
}

async function requestCourseJson(messages: ChatMessage[]): Promise<string> {
  const { content } = await chatCompletion({
    messages,
    temperature: 0.4,
    maxTokens: 3000,
    jsonMode: true,
  });

  return content;
}

export async function generateCourseFromBrief(
  settings: CourseGenerationSettings,
  brief: CourseBrief,
): Promise<Course> {
  const messages: ChatMessage[] = [
    { role: "system", content: buildSystemPrompt() },
    { role: "user", content: buildCoursePrompt(settings, brief) },
  ];

  const firstAttempt = await requestCourseJson(messages);

  try {
    return parseCourse(extractJsonObject(firstAttempt));
  } catch (error) {
    const issues =
      error instanceof ZodError
        ? formatZodIssues(error)
        : [error instanceof Error ? error.message : "Response was not valid JSON."];

    const repairAttempt = await requestCourseJson([
      { role: "system", content: buildSystemPrompt() },
      { role: "user", content: buildRepairPrompt(firstAttempt, issues) },
    ]);

    return parseCourse(extractJsonObject(repairAttempt));
  }
}
