import { describe, expect, it } from "vitest";
import { courseSchema, imageQuizSlideSchema, sampleCourse } from ".";

describe("courseSchema", () => {
  it("accepts the sample course", () => {
    expect(() => courseSchema.parse(sampleCourse)).not.toThrow();
  });

  it("rejects a quiz whose correct option is missing", () => {
    const malformedCourse = structuredClone(sampleCourse);
    const quiz = malformedCourse.slides.find(
      (slide) => slide.type === "single_choice_quiz",
    );

    if (!quiz || quiz.type !== "single_choice_quiz") {
      throw new Error("Sample course must include a single-choice quiz.");
    }

    quiz.correctOptionId = "missing";

    expect(() => courseSchema.parse(malformedCourse)).toThrow(
      /correctOptionId/,
    );
  });

  it("accepts an image quiz and enforces its correct option", () => {
    const imageQuiz = {
      id: "pick-the-tool",
      type: "image_quiz",
      title: "Pick the right tool",
      question: "Which knife do you use for chopping vegetables?",
      options: [
        { id: "chef", label: "Chef's knife", emoji: "🔪" },
        { id: "bread", label: "Bread knife", emoji: "🍞" },
      ],
      correctOptionId: "chef",
      explanation: "A chef's knife gives the control needed for safe chopping.",
    };

    expect(() => imageQuizSlideSchema.parse(imageQuiz)).not.toThrow();
    expect(() =>
      imageQuizSlideSchema.parse({ ...imageQuiz, correctOptionId: "missing" }),
    ).toThrow(/correctOptionId/);
  });

  it("rejects quizzes with duplicate option ids", () => {
    const malformedCourse = structuredClone(sampleCourse);
    const quiz = malformedCourse.slides.find(
      (slide) => slide.type === "single_choice_quiz",
    );

    if (!quiz || quiz.type !== "single_choice_quiz") {
      throw new Error("Sample course must include a single-choice quiz.");
    }

    quiz.options = quiz.options.map((option) => ({ ...option, id: "same" }));
    quiz.correctOptionId = "same";

    expect(() => courseSchema.parse(malformedCourse)).toThrow(/unique/);
  });

  it("rejects malformed slide shapes", () => {
    const malformedCourse = {
      ...sampleCourse,
      slides: [
        ...sampleCourse.slides,
        {
          id: "bad-slide",
          type: "checklist",
          title: "Broken checklist",
          items: ["Only one item"],
        },
      ],
    };

    expect(() => courseSchema.parse(malformedCourse)).toThrow();
  });
});
