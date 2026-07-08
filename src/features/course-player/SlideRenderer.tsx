import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Circle,
  Image,
  Lightbulb,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { Button } from "../../components/ui/Button";
import type { CourseSlide } from "../../entities/course";

type AnswerValue = string | boolean;

const IMAGE_QUIZ_TILE_GRADIENTS = [
  "from-rose-100 to-orange-100",
  "from-sky-100 to-indigo-100",
  "from-amber-100 to-yellow-100",
  "from-emerald-100 to-teal-100",
];

type SlideRendererProps = {
  answer?: AnswerValue;
  checkedItems: string[];
  heroImagePending?: boolean;
  heroImageUrl?: string | null;
  onAnswer: (value: AnswerValue) => void;
  onToggleChecklistItem: (item: string) => void;
  slide: CourseSlide;
};

export function SlideRenderer({
  answer,
  checkedItems,
  heroImagePending = false,
  heroImageUrl = null,
  onAnswer,
  onToggleChecklistItem,
  slide,
}: SlideRendererProps) {
  switch (slide.type) {
    case "cover":
      return (
        <div className="story-cover-shell flex h-full flex-col justify-end overflow-hidden bg-slate-950 px-5 pb-[calc(env(safe-area-inset-bottom)+8rem)] pt-[calc(env(safe-area-inset-top)+6rem)] text-white sm:p-7 sm:pb-40">
          {heroImageUrl ? (
            <div className="absolute inset-0" aria-hidden="true">
              <img
                alt=""
                className="story-hero-image h-full w-full object-cover"
                src={heroImageUrl}
              />
              <div className="absolute inset-0 bg-gradient-to-b from-slate-950/20 via-slate-950/45 to-slate-950" />
            </div>
          ) : (
            <>
              <div className="story-cover-visual absolute inset-0" aria-hidden="true">
                <div className="story-cover-card story-cover-card-one" />
                <div className="story-cover-card story-cover-card-two" />
                <div className="story-cover-bowl" />
                <div className="story-cover-leaf story-cover-leaf-one" />
                <div className="story-cover-leaf story-cover-leaf-two" />
                <div className="story-cover-leaf story-cover-leaf-three" />
              </div>
              <div className="absolute inset-x-0 bottom-0 h-[60%] bg-slate-950" />
            </>
          )}
          <div className="relative z-20 max-w-[19rem]">
            {heroImagePending && !heroImageUrl ? (
              <div className="mb-4 flex w-fit animate-pulse items-center gap-2 rounded-full border border-white/40 bg-black/30 px-3 py-1.5 text-xs font-bold backdrop-blur">
                <Sparkles aria-hidden="true" className="size-3.5" />
                Illustrating cover…
              </div>
            ) : null}
            {slide.eyebrow ? (
              <div className="mb-4 inline-flex rounded-full border border-white/50 bg-white/12 px-4 py-2 text-sm font-bold backdrop-blur">
                {slide.eyebrow}
              </div>
            ) : null}
            <div className="mb-5 inline-flex rounded-full border border-white/50 bg-black/20 px-4 py-2 text-sm font-bold backdrop-blur">
              {slide.stepCount} Steps
            </div>
            <h2 className="story-content-title text-balance text-[clamp(2rem,10vw,2.5rem)] font-black leading-[0.96]">
              {slide.title}
            </h2>
            {slide.body ? (
              <p className="story-content-body mt-4 text-base leading-7 text-white/82">{slide.body}</p>
            ) : null}
          </div>
        </div>
      );
    case "overview":
      return (
        <ContentShell eyebrow="Overview" title={slide.title} body={slide.body}>
          <div className="space-y-2.5">
            {slide.points.map((point, index) => (
              <div
                className="story-option-card flex min-h-[54px] items-center gap-3 rounded-xl bg-[#eaf4ff] p-3 text-[13px] font-black leading-tight text-[#2b3038] sm:min-h-[58px]"
                key={point}
              >
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-[#171653] text-xs text-white">
                  {index + 1}
                </span>
                {point}
              </div>
            ))}
          </div>
        </ContentShell>
      );
    case "image_text":
      return (
        <ContentShell eyebrow="Practice" title={slide.title} body={slide.body}>
          <div className="mt-auto rounded-[28px] border border-slate-200 bg-slate-100 p-4 shadow-sm">
            <div className="salad-visual relative aspect-[4/3] overflow-hidden rounded-[22px] border border-slate-200 bg-white text-center">
              <div className="absolute bottom-5 left-1/2 z-10 w-[78%] -translate-x-1/2">
                <Image aria-hidden="true" className="mx-auto mb-3 size-8 text-slate-700" />
                <p className="px-4 text-sm font-bold leading-6 text-slate-700">
                  {slide.imageHint}
                </p>
              </div>
            </div>
          </div>
        </ContentShell>
      );
    case "callout": {
      const config = {
        remember: {
          icon: ShieldCheck,
          label: "Remember",
          className: "bg-slate-100 text-slate-950",
        },
        tip: {
          icon: Lightbulb,
          label: "Tip",
          className: "bg-emerald-50 text-emerald-950",
        },
        warning: {
          icon: AlertTriangle,
          label: "Watch out",
          className: "bg-amber-50 text-amber-950",
        },
      }[slide.tone];
      const Icon = config.icon;

      return (
        <ContentShell eyebrow={config.label} title={slide.title}>
          <div className={`rounded-[28px] p-5 shadow-sm ${config.className}`}>
            <Icon aria-hidden="true" className="mb-5 size-10" />
            <p className="text-xl font-black leading-tight">{slide.body}</p>
          </div>
        </ContentShell>
      );
    }
    case "checklist":
      return (
        <ContentShell eyebrow="Checklist" title={slide.title} body={slide.body}>
          <div className="space-y-2.5 sm:space-y-3">
            {slide.items.map((item) => {
              const isChecked = checkedItems.includes(item);

              return (
                <button
                  aria-pressed={isChecked}
                  className={`story-option-card flex w-full items-center gap-3 rounded-[22px] border p-3.5 text-left text-[13px] font-bold leading-5 shadow-sm transition sm:p-4 sm:text-sm ${
                    isChecked
                      ? "border-emerald-300 bg-emerald-50 text-emerald-950"
                      : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                  }`}
                  key={item}
                  onClick={() => onToggleChecklistItem(item)}
                  type="button"
                >
                  <span
                    className={`grid size-8 shrink-0 place-items-center rounded-full ${
                      isChecked ? "bg-emerald-500 text-white" : "bg-slate-100 text-slate-400"
                    }`}
                  >
                    {isChecked ? (
                      <Check aria-hidden="true" className="size-4" />
                    ) : (
                      <Circle aria-hidden="true" className="size-4" />
                    )}
                  </span>
                  {item}
                </button>
              );
            })}
          </div>
        </ContentShell>
      );
    case "single_choice_quiz": {
      const selected = typeof answer === "string" ? answer : undefined;
      const isAnswered = selected !== undefined;
      const isCorrect = selected === slide.correctOptionId;

      return (
        <ContentShell eyebrow="Knowledge check" title={slide.title} body={slide.question}>
          <div className="space-y-2.5 sm:space-y-3">
            {slide.options.map((option, index) => {
              const isSelected = selected === option.id;
              const isCorrectOption = option.id === slide.correctOptionId;
              const showCorrect = isAnswered && isCorrectOption;
              const showWrong = isAnswered && isSelected && !isCorrectOption;

              return (
                <button
                  className={`story-option-card flex w-full items-center gap-3 rounded-[22px] border p-3.5 text-left text-[13px] font-bold leading-5 shadow-sm transition sm:p-4 sm:text-sm ${
                    showCorrect
                      ? "border-emerald-400 bg-emerald-50 text-emerald-950"
                      : showWrong
                        ? "border-red-300 bg-red-50 text-red-950"
                        : isSelected
                          ? "border-slate-500 bg-slate-100 text-slate-950"
                          : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                  }`}
                  key={option.id}
                  onClick={() => onAnswer(option.id)}
                  type="button"
                >
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-slate-950 text-white">
                    {String.fromCharCode(65 + index)}
                  </span>
                  <span className="flex-1">{option.label}</span>
                  {showCorrect ? <CheckCircle2 aria-label="Correct answer" className="size-5" /> : null}
                  {showWrong ? <X aria-label="Incorrect answer" className="size-5" /> : null}
                </button>
              );
            })}
          </div>
          {isAnswered ? (
            <Feedback correct={isCorrect} explanation={slide.explanation} />
          ) : null}
        </ContentShell>
      );
    }
    case "image_quiz": {
      const selected = typeof answer === "string" ? answer : undefined;
      const isAnswered = selected !== undefined;
      const isCorrect = selected === slide.correctOptionId;

      return (
        <ContentShell eyebrow="Image quiz" title={slide.title} body={slide.question}>
          <div className="grid grid-cols-2 gap-3">
            {slide.options.map((option, index) => {
              const isSelected = selected === option.id;
              const isCorrectOption = option.id === slide.correctOptionId;
              const showCorrect = isAnswered && isCorrectOption;
              const showWrong = isAnswered && isSelected && !isCorrectOption;

              return (
                <button
                  className={`story-option-card overflow-hidden rounded-[22px] border-2 text-left shadow-sm transition ${
                    showCorrect
                      ? "border-emerald-400"
                      : showWrong
                        ? "border-red-300"
                        : isSelected
                          ? "border-slate-500"
                          : "border-slate-200 hover:border-slate-300"
                  }`}
                  key={option.id}
                  onClick={() => onAnswer(option.id)}
                  type="button"
                >
                  <div
                    className={`relative grid aspect-square place-items-center bg-gradient-to-br ${
                      IMAGE_QUIZ_TILE_GRADIENTS[index % IMAGE_QUIZ_TILE_GRADIENTS.length]
                    }`}
                  >
                    <span aria-hidden="true" className="text-5xl">
                      {option.emoji}
                    </span>
                    {showCorrect ? (
                      <span className="absolute bottom-2 right-2 grid size-7 place-items-center rounded-full bg-emerald-500 text-white">
                        <CheckCircle2 aria-label="Correct answer" className="size-4" />
                      </span>
                    ) : null}
                    {showWrong ? (
                      <span className="absolute bottom-2 right-2 grid size-7 place-items-center rounded-full bg-red-500 text-white">
                        <X aria-label="Incorrect answer" className="size-4" />
                      </span>
                    ) : null}
                  </div>
                  <p className="bg-white px-3 py-2.5 text-center text-[13px] font-black leading-tight text-slate-800">
                    {option.label}
                  </p>
                </button>
              );
            })}
          </div>
          {isAnswered ? (
            <Feedback correct={isCorrect} explanation={slide.explanation} />
          ) : null}
        </ContentShell>
      );
    }
    case "true_false": {
      const selected = typeof answer === "boolean" ? answer : undefined;
      const isAnswered = selected !== undefined;
      const isCorrect = selected === slide.correctAnswer;

      return (
        <ContentShell eyebrow="True or false" title={slide.title} body={slide.statement}>
          <div className="grid grid-cols-2 gap-3">
            {[true, false].map((value) => {
              const isSelected = selected === value;
              const showCorrect = isAnswered && value === slide.correctAnswer;
              const showWrong = isAnswered && isSelected && value !== slide.correctAnswer;

              return (
                <button
                  className={`rounded-[24px] border p-4 text-sm font-black shadow-sm transition sm:p-5 sm:text-base ${
                    showCorrect
                      ? "border-emerald-400 bg-emerald-50 text-emerald-950"
                      : showWrong
                        ? "border-red-300 bg-red-50 text-red-950"
                        : isSelected
                          ? "border-slate-500 bg-slate-100"
                          : "border-slate-200 bg-white hover:bg-slate-50"
                  }`}
                  key={String(value)}
                  onClick={() => onAnswer(value)}
                  type="button"
                >
                  {value ? "True" : "False"}
                </button>
              );
            })}
          </div>
          {isAnswered ? (
            <Feedback correct={isCorrect} explanation={slide.explanation} />
          ) : null}
        </ContentShell>
      );
    }
    case "completion":
      return (
        <ContentShell eyebrow="Complete" title={slide.title} body={slide.body}>
          <div className="rounded-[28px] bg-emerald-50 p-5 text-emerald-950 shadow-sm">
            <CheckCircle2 aria-hidden="true" className="mb-4 size-12" />
            <ul className="space-y-3">
              {slide.summary.map((item) => (
                <li className="flex items-center gap-3 text-sm font-bold" key={item}>
                  <Check aria-hidden="true" className="size-4" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </ContentShell>
      );
  }
}

function ContentShell({
  body,
  children,
  eyebrow,
  title,
}: {
  body?: string;
  children: React.ReactNode;
  eyebrow: string;
  title: string;
}) {
  return (
    <div className="story-content-shell flex h-full flex-col overflow-y-auto bg-white px-5 pb-[calc(env(safe-area-inset-bottom)+8rem)] pt-[calc(env(safe-area-inset-top)+6.5rem)] sm:p-7 sm:pb-32 sm:pt-28">
      <p className="mb-3 text-xs font-black uppercase tracking-[0.16em] text-slate-500 sm:mb-4">
        {eyebrow}
      </p>
      <h2 className="story-content-title text-balance text-[clamp(2rem,10vw,2.8rem)] font-black leading-[1.04] text-[#171b25] sm:text-[1.9rem] sm:leading-[1.08]">
        {title}
      </h2>
      {body ? (
        <p className="story-content-body mt-3 text-[clamp(1rem,4.8vw,1.25rem)] leading-8 text-slate-600 sm:mt-4 sm:text-base sm:leading-7">
          {body}
        </p>
      ) : null}
      <div className="story-content-children relative z-20 mt-5 sm:mt-6">{children}</div>
    </div>
  );
}

function Feedback({
  correct,
  explanation,
}: {
  correct: boolean;
  explanation: string;
}) {
  return (
    <div
      className={`mt-4 rounded-[22px] p-4 text-sm font-semibold leading-6 ${
        correct ? "bg-emerald-50 text-emerald-950" : "bg-amber-50 text-amber-950"
      }`}
    >
      <p className="mb-1 font-black">{correct ? "Correct" : "Not quite"}</p>
      {explanation}
    </div>
  );
}
