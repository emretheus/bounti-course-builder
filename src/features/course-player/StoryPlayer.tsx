import { ArrowLeft, ArrowRight, Flag, Pointer, RotateCcw, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { PhoneFrame } from "../../components/ui/PhoneFrame";
import { ProgressBars } from "../../components/ui/ProgressBars";
import type { Course, CourseSlide } from "../../entities/course";
import { SlideRenderer } from "./SlideRenderer";

type AnswerValue = string | boolean;

type StoryPlayerProps = {
  className?: string;
  course: Course;
  frame?: "device" | "app";
  heroImagePending?: boolean;
  heroImageUrl?: string | null;
  onBackToBuilder?: () => void;
  onSlideChange?: (slideId: string) => void;
  selectedSlideId?: string;
  showHeader?: boolean;
};

export function StoryPlayer({
  className = "",
  course,
  frame = "device",
  heroImagePending = false,
  heroImageUrl = null,
  onBackToBuilder,
  onSlideChange,
  selectedSlideId,
  showHeader = true,
}: StoryPlayerProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [transitionDirection, setTransitionDirection] = useState<"next" | "previous">("next");
  const [answers, setAnswers] = useState<Record<string, AnswerValue>>({});
  const [checkedItems, setCheckedItems] = useState<Record<string, string[]>>({});
  const [gateHint, setGateHint] = useState<{ message: string; nonce: number } | null>(null);
  const currentSlide = course.slides[currentIndex];
  const isLastSlide = currentIndex === course.slides.length - 1;
  const canContinue = getCanContinue(
    currentSlide,
    answers[currentSlide.id],
    checkedItems[currentSlide.id] ?? [],
  );
  const score = useMemo(() => calculateScore(course.slides, answers), [answers, course.slides]);
  const progressTone = currentSlide.type === "cover" ? "light" : "dark";

  useEffect(() => {
    setCurrentIndex(0);
    setTransitionDirection("next");
    setAnswers({});
    setCheckedItems({});
    setGateHint(null);
  }, [course]);

  useEffect(() => {
    if (canContinue) {
      setGateHint(null);
    }
  }, [canContinue]);

  useEffect(() => {
    if (!gateHint) {
      return;
    }

    const timeoutId = window.setTimeout(() => setGateHint(null), 2600);
    return () => window.clearTimeout(timeoutId);
  }, [gateHint]);

  useEffect(() => {
    if (!selectedSlideId) {
      return;
    }

    const nextIndex = course.slides.findIndex((slide) => slide.id === selectedSlideId);
    if (nextIndex >= 0) {
      setTransitionDirection(nextIndex >= currentIndex ? "next" : "previous");
      setCurrentIndex(nextIndex);
    }
  }, [course.slides, currentIndex, selectedSlideId]);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "ArrowRight") {
        goNext();
      }

      if (event.key === "ArrowLeft") {
        goPrevious();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  });

  function setSlideIndex(nextIndex: number) {
    const boundedIndex = Math.max(0, Math.min(nextIndex, course.slides.length - 1));
    setTransitionDirection(boundedIndex >= currentIndex ? "next" : "previous");
    setCurrentIndex(boundedIndex);
    setGateHint(null);
    onSlideChange?.(course.slides[boundedIndex]?.id ?? "");
  }

  function goNext() {
    if (!canContinue && currentSlide.type !== "completion") {
      setGateHint({
        message: getGateHintMessage(
          currentSlide,
          checkedItems[currentSlide.id] ?? [],
        ),
        nonce: Date.now(),
      });
      return;
    }

    setSlideIndex(Math.min(currentIndex + 1, course.slides.length - 1));
  }

  function goPrevious() {
    setSlideIndex(currentIndex - 1);
  }

  function restartCourse() {
    setAnswers({});
    setCheckedItems({});
    setSlideIndex(0);
  }

  function handleChecklistToggle(item: string) {
    setCheckedItems((current) => {
      const existing = current[currentSlide.id] ?? [];
      const nextItems = existing.includes(item)
        ? existing.filter((value) => value !== item)
        : [...existing, item];

      return {
        ...current,
        [currentSlide.id]: nextItems,
      };
    });
  }

  const playerSurface = (
    <div className="relative h-full">
      <div className="absolute left-4 right-4 top-[calc(env(safe-area-inset-top)+0.75rem)] z-40 sm:left-7 sm:right-7 sm:top-7">
        <ProgressBars
          currentIndex={currentIndex}
          tone={progressTone}
          total={course.slides.length}
        />
      </div>

      <button
        aria-label="Previous slide"
        className="absolute bottom-0 left-0 top-20 z-10 w-1/4"
        disabled={currentIndex === 0}
        onClick={goPrevious}
        type="button"
      />
      <button
        aria-label="Next slide"
        className="absolute bottom-0 right-0 top-20 z-10 w-1/4"
        disabled={isLastSlide}
        onClick={goNext}
        type="button"
      />

      {gateHint ? (
        <div
          className="story-gate-hint absolute bottom-[calc(env(safe-area-inset-bottom)+7rem)] left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-slate-950/90 px-4 py-2.5 text-sm font-black text-white shadow-lg backdrop-blur"
          key={gateHint.nonce}
          role="status"
        >
          <Pointer aria-hidden="true" className="size-4 shrink-0" />
          {gateHint.message}
        </div>
      ) : null}

      <div className="story-control-row absolute left-4 right-4 top-[calc(env(safe-area-inset-top)+2.45rem)] z-50 flex items-center justify-between sm:left-7 sm:right-7 sm:top-14">
        <button
          aria-label="Previous slide"
          className="phone-icon-button grid size-9 place-items-center bg-white text-[#171b25] shadow-bounti-control sm:size-10"
          disabled={currentIndex === 0}
          onClick={goPrevious}
          type="button"
        >
          <ArrowLeft aria-hidden="true" className="size-5" />
        </button>

        <div className="flex items-center gap-2.5 sm:gap-3">
          <button
            aria-label="Flag slide"
            className="phone-icon-button grid size-9 place-items-center bg-white text-[#171b25] shadow-bounti-control sm:size-10"
            type="button"
          >
            <Flag aria-hidden="true" className="size-5" />
          </button>
          <button
            aria-label="Back to course builder"
            className="phone-icon-button grid size-9 place-items-center bg-white text-[#171b25] shadow-bounti-control sm:size-10"
            onClick={onBackToBuilder}
            type="button"
          >
            <X aria-hidden="true" className="size-5" />
          </button>
        </div>
      </div>

      <div
        className={`story-slide-transition story-slide-${transitionDirection} relative z-20 h-full`}
        key={currentSlide.id}
      >
        <SlideRenderer
          answer={answers[currentSlide.id]}
          checkedItems={checkedItems[currentSlide.id] ?? []}
          heroImagePending={heroImagePending}
          heroImageUrl={heroImageUrl}
          onAnswer={(value) =>
            setAnswers((current) => ({ ...current, [currentSlide.id]: value }))
          }
          onToggleChecklistItem={handleChecklistToggle}
          slide={currentSlide}
        />
      </div>

      {frame === "device" && currentSlide.type === "completion" ? (
        <div className="absolute bottom-[calc(env(safe-area-inset-bottom)+2rem)] left-5 right-28 z-40 rounded-2xl bg-white px-4 py-3 text-sm font-black text-[#171b25] shadow-bounti-control sm:left-7 sm:right-28 sm:bottom-10">
          Score: {score.correct}/{score.total}
        </div>
      ) : null}

      {frame === "device" ? (
        <button
          aria-label={currentSlide.type === "completion" ? "Restart course" : getCtaLabel(currentSlide, canContinue)}
          className={`absolute bottom-8 right-7 z-50 grid size-16 place-items-center rounded-full bg-[#48adef] text-white shadow-[0_6px_0_#2286c5] transition hover:bg-[#3aa4e7] disabled:cursor-not-allowed disabled:opacity-50 ${
            !canContinue && currentSlide.type !== "completion" ? "opacity-60" : ""
          }`}
          disabled={currentSlide.type !== "completion" && isLastSlide}
          onClick={currentSlide.type === "completion" ? restartCourse : goNext}
          type="button"
        >
          {currentSlide.type === "completion" ? (
            <RotateCcw aria-hidden="true" className="size-7" />
          ) : (
            <ArrowRight aria-hidden="true" className="size-8" />
          )}
        </button>
      ) : null}
    </div>
  );

  return (
    <section className={`${showHeader ? "space-y-4" : ""} ${className}`}>
      {showHeader ? (
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
              Live mobile preview
            </p>
            <h2 className="mt-1 font-display text-2xl font-black text-slate-950">
              Try the course
            </h2>
          </div>
          <div className="hidden rounded-xl border border-slate-200 bg-white px-3 py-2 text-right text-xs font-bold text-slate-600 shadow-sm sm:block">
            9:19 story player
          </div>
        </div>
      ) : null}

      {frame === "device" ? (
        <PhoneFrame>{playerSurface}</PhoneFrame>
      ) : (
        <div className="story-player-app flex h-full min-h-0 flex-col overflow-hidden bg-white">
          <div className="min-h-0 flex-1 overflow-hidden">{playerSurface}</div>
          <div className="shrink-0 border-t border-[#e5e9f0] bg-white px-4 pb-[calc(env(safe-area-inset-bottom)+0.55rem)] pt-2.5">
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-[10px] font-black uppercase tracking-[0.14em] text-[#7b8493]">
                  Step {currentIndex + 1} of {course.slides.length}
                </p>
                {currentSlide.type === "completion" ? (
                  <p className="mt-0.5 text-xs font-black text-[#171b25]">
                    Score: {score.correct}/{score.total}
                  </p>
                ) : (
                  <p className="mt-0.5 truncate text-xs font-bold text-[#5f6978]">
                    {getCtaLabel(currentSlide, canContinue)}
                  </p>
                )}
              </div>
              <button
                aria-label={currentSlide.type === "completion" ? "Restart course" : getCtaLabel(currentSlide, canContinue)}
                className={`inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-[#48adef] px-4 text-sm font-black text-white shadow-[0_4px_0_#2286c5] transition hover:bg-[#3aa4e7] disabled:cursor-not-allowed disabled:opacity-50 ${
                  !canContinue && currentSlide.type !== "completion" ? "opacity-60" : ""
                }`}
                disabled={currentSlide.type !== "completion" && isLastSlide}
                onClick={currentSlide.type === "completion" ? restartCourse : goNext}
                type="button"
              >
                {currentSlide.type === "completion" ? "Restart" : "Continue"}
                {currentSlide.type === "completion" ? (
                  <RotateCcw aria-hidden="true" className="size-4" />
                ) : (
                  <ArrowRight aria-hidden="true" className="size-5" />
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

function getCanContinue(
  slide: CourseSlide,
  answer: AnswerValue | undefined,
  checkedItems: string[],
) {
  if (slide.type === "single_choice_quiz" || slide.type === "image_quiz") {
    return typeof answer === "string";
  }

  if (slide.type === "true_false") {
    return typeof answer === "boolean";
  }

  if (slide.type === "checklist") {
    return checkedItems.length === slide.items.length;
  }

  return true;
}

function getGateHintMessage(slide: CourseSlide, checkedItems: string[]) {
  if (slide.type === "checklist") {
    const remaining = slide.items.length - checkedItems.length;
    return remaining === 1
      ? "1 item left — tick it to continue"
      : `${remaining} items left — tick them to continue`;
  }

  if (slide.type === "single_choice_quiz" || slide.type === "image_quiz") {
    return "Pick an answer to continue";
  }

  if (slide.type === "true_false") {
    return "Choose True or False to continue";
  }

  return "Complete this step to continue";
}

function getCtaLabel(slide: CourseSlide, canContinue: boolean) {
  if (
    slide.type === "single_choice_quiz" ||
    slide.type === "image_quiz" ||
    slide.type === "true_false"
  ) {
    return canContinue ? "Continue" : "Choose answer";
  }

  if (slide.type === "checklist") {
    return canContinue ? "Continue" : "Complete list";
  }

  return "Continue";
}

function calculateScore(slides: CourseSlide[], answers: Record<string, AnswerValue>) {
  let total = 0;
  let correct = 0;

  for (const slide of slides) {
    if (slide.type === "single_choice_quiz" || slide.type === "image_quiz") {
      total += 1;
      if (answers[slide.id] === slide.correctOptionId) {
        correct += 1;
      }
    }

    if (slide.type === "true_false") {
      total += 1;
      if (answers[slide.id] === slide.correctAnswer) {
        correct += 1;
      }
    }
  }

  return { correct, total };
}
