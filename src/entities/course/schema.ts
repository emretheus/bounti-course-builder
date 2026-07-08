import { z } from "zod";

const baseSlideSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1).max(90),
  body: z.string().max(420).optional(),
});

export const coverSlideSchema = baseSlideSchema.extend({
  type: z.literal("cover"),
  eyebrow: z.string().max(50).optional(),
  stepCount: z.number().int().min(1).max(12),
});

export const overviewSlideSchema = baseSlideSchema.extend({
  type: z.literal("overview"),
  points: z.array(z.string().min(1).max(110)).min(2).max(5),
});

export const imageTextSlideSchema = baseSlideSchema.extend({
  type: z.literal("image_text"),
  imageHint: z.string().min(1).max(80),
});

export const calloutSlideSchema = baseSlideSchema.extend({
  type: z.literal("callout"),
  tone: z.enum(["tip", "warning", "remember"]),
});

export const checklistSlideSchema = baseSlideSchema.extend({
  type: z.literal("checklist"),
  items: z.array(z.string().min(1).max(90)).min(2).max(6),
});

const quizOptionSchema = z.object({
  id: z.string().min(1),
  label: z.string().min(1).max(120),
});

function requireValidOptions(
  slide: { options: Array<{ id: string }>; correctOptionId: string },
  ctx: z.RefinementCtx,
) {
  if (!slide.options.some((option) => option.id === slide.correctOptionId)) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: "correctOptionId must match one of the quiz options",
      path: ["correctOptionId"],
    });
  }

  if (new Set(slide.options.map((option) => option.id)).size !== slide.options.length) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: "quiz option ids must be unique",
      path: ["options"],
    });
  }
}

export const singleChoiceQuizSlideSchema = baseSlideSchema
  .extend({
    type: z.literal("single_choice_quiz"),
    question: z.string().min(1).max(160),
    options: z.array(quizOptionSchema).min(2).max(4),
    correctOptionId: z.string().min(1),
    explanation: z.string().min(1).max(220),
  })
  .superRefine(requireValidOptions);

const imageQuizOptionSchema = z.object({
  id: z.string().min(1),
  label: z.string().min(1).max(60),
  emoji: z.string().min(1).max(8),
});

export const imageQuizSlideSchema = baseSlideSchema
  .extend({
    type: z.literal("image_quiz"),
    question: z.string().min(1).max(160),
    options: z.array(imageQuizOptionSchema).min(2).max(4),
    correctOptionId: z.string().min(1),
    explanation: z.string().min(1).max(220),
  })
  .superRefine(requireValidOptions);

export const trueFalseSlideSchema = baseSlideSchema.extend({
  type: z.literal("true_false"),
  statement: z.string().min(1).max(180),
  correctAnswer: z.boolean(),
  explanation: z.string().min(1).max(220),
});

export const completionSlideSchema = baseSlideSchema.extend({
  type: z.literal("completion"),
  summary: z.array(z.string().min(1).max(110)).min(2).max(5),
});

export const courseSlideSchema = z.union([
  coverSlideSchema,
  overviewSlideSchema,
  imageTextSlideSchema,
  calloutSlideSchema,
  checklistSlideSchema,
  singleChoiceQuizSlideSchema,
  imageQuizSlideSchema,
  trueFalseSlideSchema,
  completionSlideSchema,
]);

export const courseSchema = z.object({
  schemaVersion: z.literal("1.0"),
  title: z.string().min(1).max(80),
  description: z.string().min(1).max(220),
  audienceRole: z.string().min(1).max(60),
  language: z.string().min(1).max(40),
  estimatedMinutes: z.number().int().min(2).max(20),
  learningObjectives: z.array(z.string().min(1).max(120)).min(2).max(4),
  skillTags: z.array(z.string().min(1).max(30)).min(2).max(6),
  slides: z.array(courseSlideSchema).min(5).max(10),
});

export type Course = z.infer<typeof courseSchema>;
export type CourseSlide = z.infer<typeof courseSlideSchema>;
export type SlideType = CourseSlide["type"];
export type QuizSlide = z.infer<typeof singleChoiceQuizSlideSchema>;
export type ImageQuizSlide = z.infer<typeof imageQuizSlideSchema>;
export type TrueFalseSlide = z.infer<typeof trueFalseSlideSchema>;
export type ChecklistSlide = z.infer<typeof checklistSlideSchema>;

export function parseCourse(input: unknown): Course {
  return courseSchema.parse(input);
}
