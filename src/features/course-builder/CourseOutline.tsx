import {
  CheckSquare,
  Image,
  LayoutGrid,
  ListChecks,
  MessageSquareText,
  MoreHorizontal,
  PlayCircle,
  Plus,
  Trophy,
  Zap,
} from "lucide-react";
import type { Course, CourseSlide, SlideType } from "../../entities/course";

type CourseOutlineProps = {
  course: Course;
  onSelectSlide: (slideId: string) => void;
  selectedSlideId: string;
};

const slideConfig: Record<
  SlideType,
  { icon: typeof PlayCircle; label: string; color: string }
> = {
  cover: { icon: PlayCircle, label: "Welcome", color: "bg-[#ef5146]" },
  overview: { icon: ListChecks, label: "Overview", color: "bg-[#ef5146]" },
  image_text: { icon: Image, label: "Image + Text", color: "bg-[#f8c547]" },
  callout: { icon: Zap, label: "Callout with Image", color: "bg-[#6746b5]" },
  checklist: { icon: CheckSquare, label: "Checklist", color: "bg-[#55cf62]" },
  single_choice_quiz: { icon: Trophy, label: "Single Choice Quiz", color: "bg-[#ed8ac8]" },
  image_quiz: { icon: LayoutGrid, label: "Image Quiz", color: "bg-[#ef5146]" },
  true_false: { icon: MessageSquareText, label: "True/False", color: "bg-[#55cf62]" },
  completion: { icon: Trophy, label: "Completion", color: "bg-[#95c95e]" },
};

export function CourseOutline({
  course,
  onSelectSlide,
  selectedSlideId,
}: CourseOutlineProps) {
  return (
    <aside className="bounti-sidebar flex min-h-0 flex-col border-r border-[#e5e9f0] bg-white">
      <div className="flex items-center justify-between border-b border-[#e5e9f0] px-5 py-5 xl:px-7 xl:py-6">
        <div className="flex min-w-0 items-center gap-3">
          <button
            aria-label="Back"
            className="grid size-9 shrink-0 place-items-center rounded-full text-[#111827] transition hover:bg-[#f3f6fa]"
            type="button"
          >
            <span className="text-3xl leading-none">&lsaquo;</span>
          </button>
          <h2 className="truncate text-xl font-black text-[#171b25] xl:text-2xl">
            Welcome to the training!
          </h2>
        </div>
        <button
          aria-label="Add step"
          className="grid size-10 shrink-0 place-items-center rounded-lg bg-[#eaf4ff] text-[#2f8de8] transition hover:bg-[#ddecff]"
          type="button"
        >
          <Plus aria-hidden="true" className="size-5" />
        </button>
      </div>

      <ol className="min-h-0 flex-1 space-y-3 overflow-y-auto px-4 py-5 xl:px-6 xl:py-7">
        {course.slides.map((slide) => (
          <StepItem
            isActive={slide.id === selectedSlideId}
            key={slide.id}
            onSelect={() => onSelectSlide(slide.id)}
            slide={slide}
          />
        ))}
      </ol>

      <div className="border-t border-[#edf0f5] bg-white px-6 py-5">
        <button
          className="flex min-h-14 w-full items-center justify-center gap-2 rounded-xl bg-[#e9f3ff] text-base font-bold text-[#3189df] shadow-inner transition hover:bg-[#ddecff]"
          type="button"
        >
          <Plus aria-hidden="true" className="size-5" />
          Add Step
        </button>
      </div>
    </aside>
  );
}

function StepItem({
  isActive,
  onSelect,
  slide,
}: {
  isActive: boolean;
  onSelect: () => void;
  slide: CourseSlide;
}) {
  const config = slideConfig[slide.type];
  const Icon = config.icon;

  return (
    <li>
      <button
        aria-current={isActive ? "step" : undefined}
        className={`group flex w-full items-center gap-3 rounded-xl border p-3 text-left transition ${
          isActive
            ? "border-[#4c9df4] bg-white shadow-[0_0_0_2px_rgba(76,157,244,0.18)]"
            : "border-transparent bg-[#f5f7fa] hover:bg-[#eef2f6]"
        }`}
        onClick={onSelect}
        type="button"
      >
        <span
          className={`grid size-11 shrink-0 place-items-center rounded-lg text-white ${config.color}`}
        >
          <Icon aria-hidden="true" className="size-5" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-base font-black leading-tight text-[#232833]">
            {slide.title}
          </span>
          <span className="mt-1 block text-sm font-medium text-[#7b8493]">
            {config.label}
          </span>
        </span>
        <MoreHorizontal
          aria-hidden="true"
          className="size-5 shrink-0 text-[#111827] opacity-80"
        />
      </button>
    </li>
  );
}
