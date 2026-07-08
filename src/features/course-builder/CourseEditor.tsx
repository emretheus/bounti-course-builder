import {
  CheckSquare,
  GripVertical,
  Image,
  Info,
  LayoutGrid,
  ListChecks,
  MessageSquareText,
  PlayCircle,
  PlusCircle,
  Trash2,
  Trophy,
  Zap,
} from "lucide-react";
import type { Course, CourseSlide, SlideType } from "../../entities/course";

type GenerationSource = "sample" | "ai" | "fallback";

type CourseEditorProps = {
  course: Course;
  error?: string;
  generationSource: GenerationSource;
  selectedSlide: CourseSlide;
};

const slideConfig: Record<
  SlideType,
  { icon: typeof PlayCircle; label: string; color: string }
> = {
  cover: { icon: PlayCircle, label: "Cover", color: "bg-[#ef5146]" },
  overview: { icon: ListChecks, label: "Overview", color: "bg-[#ef5146]" },
  image_text: { icon: Image, label: "Image + Text", color: "bg-[#f8c547]" },
  callout: { icon: Zap, label: "Callout", color: "bg-[#6746b5]" },
  checklist: { icon: CheckSquare, label: "Checklist", color: "bg-[#55cf62]" },
  single_choice_quiz: { icon: Trophy, label: "Single Choice Quiz", color: "bg-[#ed8ac8]" },
  image_quiz: { icon: LayoutGrid, label: "Image Quiz", color: "bg-[#ef5146]" },
  true_false: { icon: MessageSquareText, label: "True/False", color: "bg-[#55cf62]" },
  completion: { icon: Trophy, label: "Completion", color: "bg-[#95c95e]" },
};

export function CourseEditor({
  course,
  error,
  generationSource,
  selectedSlide,
}: CourseEditorProps) {
  const config = slideConfig[selectedSlide.type];
  const Icon = config.icon;

  return (
    <section className="min-h-0 overflow-y-auto bg-white px-6 py-7 xl:px-10 xl:py-10">
      <GeneratedCourseSummary
        course={course}
        error={error}
        source={generationSource}
      />

      <div className="mb-9 flex items-center justify-between gap-4">
        <div className="flex min-w-0 items-center gap-4">
          <span className={`grid size-12 shrink-0 place-items-center rounded-xl text-white ${config.color}`}>
            <Icon aria-hidden="true" className="size-6" />
          </span>
          <div>
            <h1 className="text-3xl font-black text-[#171b25]">{config.label}</h1>
            <p className="mt-1 text-sm font-semibold text-[#7b8493]">
              Review the generated step. Preview updates on the phone.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-[820px] space-y-8">
        <label className="block">
          <span className="mb-3 block text-base font-black text-[#202634]">
            Lesson title
          </span>
          <input
            className="h-14 w-full rounded-xl border border-[#cfd8e5] bg-white px-5 text-xl font-semibold text-[#202634] shadow-sm outline-none focus:border-[#4c9df4] focus:ring-4 focus:ring-[#4c9df4]/15"
            readOnly
            value={selectedSlide.title}
          />
          <span className="mt-2 block text-right text-sm font-semibold text-[#7b8493]">
            {selectedSlide.title.length} / 90
          </span>
        </label>

        <EditorBody slide={selectedSlide} />
      </div>
    </section>
  );
}

function GeneratedCourseSummary({
  course,
  error,
  source,
}: {
  course: Course;
  error?: string;
  source: GenerationSource;
}) {
  const copy = error
    ? "Fallback course loaded after generation error"
    : source === "ai"
      ? "Generated with OpenRouter and validated with Zod"
      : "Reviewable generated-course fallback";

  return (
    <section className="mb-10 rounded-2xl border border-[#dbe7f2] bg-[#f8fbff] p-4 shadow-sm">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.14em] text-[#7b8493]">
            Generated course
          </p>
          <h2 className="mt-1 text-xl font-black text-[#171b25]">{course.title}</h2>
        </div>
        <div
          className={`inline-flex items-center gap-2 rounded-full px-3 py-2 text-xs font-black ${
            error
              ? "bg-[#fff7ed] text-[#9a3412]"
              : "bg-[#edfdf7] text-[#047857]"
          }`}
        >
          <span className="size-2 rounded-full bg-current" />
          {copy}
        </div>
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        <Metric label="Audience" value={course.audienceRole} />
        <Metric label="Slides" value={`${course.slides.length} steps`} />
        <Metric label="Time" value={`${course.estimatedMinutes} min`} />
      </div>
    </section>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-[#e0e7f0] bg-white px-3 py-2">
      <p className="text-[10px] font-black uppercase tracking-[0.14em] text-[#7b8493]">
        {label}
      </p>
      <p className="mt-1 truncate text-sm font-black text-[#202634]">{value}</p>
    </div>
  );
}

function EditorBody({ slide }: { slide: CourseSlide }) {
  if (slide.type === "overview") {
    return (
      <OptionEditor
        eyebrow="Provide an overview"
        helper="Add your points"
        rows={slide.points}
      />
    );
  }

  if (slide.type === "checklist") {
    return (
      <OptionEditor
        eyebrow="Checklist items"
        helper="Learners must tick each item to continue"
        rows={slide.items}
      />
    );
  }

  if (slide.type === "single_choice_quiz") {
    return (
      <OptionEditor
        eyebrow={slide.question}
        helper="Mark one answer as correct in production"
        rows={slide.options.map((option) => option.label)}
      />
    );
  }

  if (slide.type === "image_quiz") {
    return (
      <OptionEditor
        eyebrow={slide.question}
        helper="Learner picks the matching visual card"
        rows={slide.options.map((option) => `${option.emoji} ${option.label}`)}
      />
    );
  }

  if (slide.type === "true_false") {
    return (
      <OptionEditor
        eyebrow="Statement"
        helper="Learner chooses true or false"
        rows={[slide.statement, `Correct answer: ${slide.correctAnswer ? "True" : "False"}`]}
      />
    );
  }

  if (slide.type === "completion") {
    return (
      <OptionEditor
        eyebrow="Completion summary"
        helper="Show what the learner can now do"
        rows={slide.summary}
      />
    );
  }

  return (
    <div>
      <div className="mb-4 flex items-center gap-2">
        <h2 className="text-xl font-black text-[#202634]">
          {slide.type === "image_text" ? "Image and supporting text" : "Lesson content"}
        </h2>
        <Info aria-hidden="true" className="size-4 text-[#9aa3b2]" />
      </div>
      <textarea
        className="min-h-36 w-full rounded-xl border border-[#cfd8e5] bg-white p-5 text-lg font-medium leading-8 text-[#202634] shadow-sm outline-none focus:border-[#4c9df4] focus:ring-4 focus:ring-[#4c9df4]/15"
        readOnly
        value={slide.body ?? ("imageHint" in slide ? slide.imageHint : "")}
      />
    </div>
  );
}

function OptionEditor({
  eyebrow,
  helper,
  rows,
}: {
  eyebrow: string;
  helper: string;
  rows: string[];
}) {
  return (
    <div>
      <div className="mb-7">
        <div className="flex items-center gap-3">
          <h2 className="text-xl font-black text-[#202634]">{eyebrow}</h2>
          <Info aria-hidden="true" className="size-4 text-[#9aa3b2]" />
        </div>
        <p className="mt-2 text-xl font-medium text-[#8a93a3]">{helper}</p>
      </div>

      <div className="space-y-4">
        {rows.map((row, index) => (
          <div className="grid grid-cols-[52px_28px_minmax(0,1fr)_32px] items-center gap-3" key={`${row}-${index}`}>
            <span className="grid size-10 place-items-center rounded-full bg-[#f4f6f8] text-lg font-black text-[#202634]">
              {index + 1}
            </span>
            <GripVertical aria-hidden="true" className="size-5 text-[#202634]" />
            <input
              className="h-14 rounded-xl border border-[#cfd8e5] bg-white px-5 text-lg font-semibold text-[#202634] shadow-sm outline-none focus:border-[#4c9df4]"
              readOnly
              value={row}
            />
            <button
              aria-label={`Delete option ${index + 1}`}
              className="grid size-9 place-items-center rounded-lg text-[#202634] transition hover:bg-[#f3f6fa]"
              type="button"
            >
              <Trash2 aria-hidden="true" className="size-5" />
            </button>
          </div>
        ))}
      </div>

      <button
        className="mt-8 inline-flex items-center gap-2 rounded-xl px-1 py-2 text-xl font-bold text-[#202634]"
        type="button"
      >
        <PlusCircle aria-hidden="true" className="size-6" />
        Add Option
      </button>
    </div>
  );
}
