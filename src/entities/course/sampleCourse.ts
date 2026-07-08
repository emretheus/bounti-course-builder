import type { Course } from "./schema";

export const sampleCourse: Course = {
  schemaVersion: "1.0",
  title: "Shift-Ready Salad Prep",
  description:
    "A quick mobile course for preparing a fresh salad consistently, safely, and ready for service.",
  audienceRole: "Kitchen team member",
  language: "English",
  estimatedMinutes: 6,
  learningObjectives: [
    "Set up a clean salad station before service",
    "Assemble ingredients in the right order",
    "Check quality before handing off the plate",
  ],
  skillTags: ["Food safety", "Prep routine", "Quality check", "Service speed"],
  slides: [
    {
      id: "cover",
      type: "cover",
      eyebrow: "New hire training",
      title: "Make a Salad That Is Ready for Service",
      body: "Learn the routine for building a fresh, consistent salad during a busy shift.",
      stepCount: 7,
    },
    {
      id: "overview",
      type: "overview",
      title: "What you will practice",
      body: "A good salad starts before the first ingredient goes into the bowl.",
      points: [
        "Clean hands, clean station, clean tools",
        "Fresh ingredients checked before use",
        "Consistent assembly order",
        "Final quality check before serving",
      ],
    },
    {
      id: "station",
      type: "checklist",
      title: "Set up the station",
      body: "Before prep, confirm the station is ready.",
      items: [
        "Wash hands and put on gloves",
        "Sanitize the cutting board and knife",
        "Check lettuce, vegetables, dressing, and toppings",
        "Place waste bin and towel within reach",
      ],
    },
    {
      id: "ingredients",
      type: "image_text",
      title: "Check freshness first",
      body: "Look for crisp greens, bright vegetables, and sealed dressing. Do not use ingredients that look wilted, slimy, or expired.",
      imageHint: "fresh salad ingredients on a clean prep counter",
    },
    {
      id: "callout",
      type: "callout",
      tone: "remember",
      title: "Remember the service standard",
      body: "Every salad should look like it came from the same kitchen, even when the shift is busy.",
    },
    {
      id: "quiz-1",
      type: "single_choice_quiz",
      title: "Quick check",
      question: "What should you do before using lettuce that looks slightly wilted?",
      options: [
        { id: "a", label: "Use it if the shift is busy" },
        { id: "b", label: "Hide it under fresher toppings" },
        { id: "c", label: "Ask a lead or replace it" },
      ],
      correctOptionId: "c",
      explanation:
        "Quality issues should be raised immediately. Do not serve ingredients you would not eat yourself.",
    },
    {
      id: "quiz-2",
      type: "true_false",
      title: "True or false",
      statement: "The final salad should be checked before it leaves the station.",
      correctAnswer: true,
      explanation:
        "A quick final check catches missing toppings, messy edges, and portion mistakes.",
    },
    {
      id: "complete",
      type: "completion",
      title: "Ready for your next shift",
      body: "You know the salad prep routine: clean setup, fresh ingredients, consistent assembly, and a final quality check.",
      summary: [
        "Prep safely",
        "Build consistently",
        "Check before serving",
      ],
    },
  ],
};
