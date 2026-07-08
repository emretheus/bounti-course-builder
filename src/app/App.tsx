import {
  ArrowLeft,
  Eye,
  Languages,
  Pencil,
  Share2,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { CourseEditor, CourseOutline, GenerationPage } from "../features/course-builder";
import { StoryPlayer } from "../features/course-player";
import type { Course } from "../entities/course";
import {
  generateCourse,
  type CourseGenerationSettings,
  type GenerationStage,
} from "../services/openrouter";

type GenerationSource = "sample" | "ai" | "fallback";

export function App() {
  const [course, setCourse] = useState<Course | null>(null);
  const [generationSource, setGenerationSource] =
    useState<GenerationSource | undefined>();
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationStage, setGenerationStage] =
    useState<GenerationStage | undefined>();
  const [generationError, setGenerationError] = useState<string | undefined>();
  const [heroImageUrl, setHeroImageUrl] = useState<string | null>(null);
  const [heroImagePending, setHeroImagePending] = useState(false);
  const [selectedSlideId, setSelectedSlideId] = useState("");
  const generationRequestId = useRef(0);

  const selectedSlide = useMemo(
    () => course?.slides.find((slide) => slide.id === selectedSlideId) ?? course?.slides[0],
    [course, selectedSlideId],
  );

  useEffect(() => {
    if (!course) {
      return;
    }

    if (!course.slides.some((slide) => slide.id === selectedSlideId)) {
      setSelectedSlideId(getInitialSlideId(course));
    }
  }, [course, selectedSlideId]);

  async function handleGenerate(settings: CourseGenerationSettings) {
    const requestId = ++generationRequestId.current;
    setIsGenerating(true);
    setGenerationError(undefined);
    setHeroImageUrl(null);

    const result = await generateCourse(settings, {
      onStage: setGenerationStage,
    });

    if (requestId !== generationRequestId.current) {
      return;
    }

    if (result.refused) {
      setGenerationError(result.error);
      setGenerationStage(undefined);
      setIsGenerating(false);
      return;
    }

    setCourse(result.course);
    setSelectedSlideId(getInitialSlideId(result.course));
    setGenerationSource(result.source);
    setGenerationError(result.error);
    setGenerationStage(undefined);
    setIsGenerating(false);

    setHeroImagePending(result.source === "ai");
    result.heroImage.then((url) => {
      if (requestId !== generationRequestId.current) {
        return;
      }

      setHeroImagePending(false);
      if (url) {
        setHeroImageUrl(url);
      }
    });
  }

  function resetCourse() {
    generationRequestId.current += 1;
    setCourse(null);
    setGenerationSource(undefined);
    setSelectedSlideId("");
    setHeroImageUrl(null);
    setHeroImagePending(false);
  }

  if (!course || !generationSource) {
    return (
      <GenerationPage
        error={generationError}
        isGenerating={isGenerating}
        onGenerate={handleGenerate}
        stage={generationStage}
      />
    );
  }

  return (
    <main className="flex h-dvh w-full flex-col overflow-hidden bg-[#f6f8fb] text-[#171b25]">
      <header className="grid min-h-14 grid-cols-[64px_minmax(0,1fr)] border-b border-[#e5e9f0] bg-white lg:hidden">
        <button
          aria-label="Generate another course"
          className="grid place-items-center border-r border-[#e5e9f0] text-[#171b25] transition hover:bg-[#f6f8fb]"
          onClick={resetCourse}
          type="button"
        >
          <ArrowLeft aria-hidden="true" className="size-5" />
        </button>

        <div className="flex min-w-0 items-center gap-2.5 px-3">
          <img
            alt="Bounti"
            className="size-7 shrink-0 object-contain"
            src="/bounti-logo.svg"
          />
          <div className="min-w-0">
            <p className="truncate text-sm font-black leading-tight text-[#171b25]">
              {course.title}
            </p>
            <p className="truncate text-[11px] font-bold text-[#7b8493]">
              Mobile course preview
            </p>
          </div>
        </div>
      </header>

      <section className="min-h-0 flex-1 overflow-hidden bg-white lg:hidden">
        <StoryPlayer
          className="h-full"
          course={course}
          frame="app"
          heroImagePending={heroImagePending}
          heroImageUrl={heroImageUrl}
          onBackToBuilder={resetCourse}
          onSlideChange={setSelectedSlideId}
          selectedSlideId={selectedSlide?.id}
          showHeader={false}
        />
      </section>

      <header className="hidden min-h-20 grid-cols-[84px_minmax(0,1fr)] border-b border-[#e5e9f0] bg-white lg:grid">
        <button
          aria-label="Generate another course"
          className="grid place-items-center border-r border-[#e5e9f0] text-[#171b25] transition hover:bg-[#f6f8fb]"
          onClick={resetCourse}
          type="button"
        >
          <ArrowLeft aria-hidden="true" className="size-5" />
        </button>

        <div className="flex min-w-0 items-center justify-between gap-6 px-7">
          <div className="flex min-w-0 items-center gap-4">
            <img
              alt="Bounti"
              className="size-9 shrink-0 object-contain"
              src="/bounti-logo.svg"
            />
            <div className="min-w-0">
              <div className="flex min-w-0 items-center gap-2">
                <h1 className="truncate text-xl font-black leading-tight text-[#171b25]">
                  {course.title}
                </h1>
                <Pencil aria-hidden="true" className="size-4 shrink-0 text-[#7b8493]" />
              </div>
              <p className="truncate text-sm font-semibold text-[#7b8493]">
                {course.description}
              </p>
            </div>
          </div>

          <div className="hidden shrink-0 items-center gap-3 xl:flex">
            <ToolbarButton ariaLabel="Preview course" icon={Eye} />
            <button
              className="inline-flex min-h-12 items-center gap-3 rounded-xl border border-[#d5dce8] bg-white px-4 text-base font-black text-[#202634] shadow-sm"
              type="button"
            >
              <Languages aria-hidden="true" className="size-5 text-[#7b8493]" />
              🇺🇸
            </button>
            <button
              className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-[#d5dce8] bg-white px-5 text-base font-black text-[#202634] shadow-sm"
              type="button"
            >
              <Share2 aria-hidden="true" className="size-4" />
              Share
            </button>
            <button
              className="min-h-12 rounded-xl bg-[#c9d4e6] px-6 text-base font-black text-white"
              type="button"
            >
              Save Change
            </button>
          </div>
        </div>
      </header>

      <div className="hidden min-h-0 flex-1 grid-cols-1 lg:grid lg:grid-cols-[320px_minmax(500px,1fr)_minmax(340px,420px)] xl:grid-cols-[380px_minmax(560px,1fr)_minmax(390px,460px)] 2xl:grid-cols-[420px_minmax(620px,1fr)_minmax(430px,520px)]">
        <CourseOutline
          course={course}
          onSelectSlide={setSelectedSlideId}
          selectedSlideId={selectedSlide?.id ?? ""}
        />

        {selectedSlide ? (
          <CourseEditor
            course={course}
            error={generationError}
            generationSource={generationSource}
            selectedSlide={selectedSlide}
          />
        ) : null}

        <aside
          className="min-h-0 border-l border-[#e5e9f0] bg-[#f3f6f9] px-4 py-6 2xl:px-8 2xl:py-8"
          id="course-player"
        >
          <StoryPlayer
            course={course}
            frame="device"
            heroImagePending={heroImagePending}
            heroImageUrl={heroImageUrl}
            onSlideChange={setSelectedSlideId}
            selectedSlideId={selectedSlide?.id}
            showHeader={false}
          />
        </aside>
      </div>
    </main>
  );
}

function getInitialSlideId(course: Course) {
  return course.slides[0]?.id ?? "";
}

function ToolbarButton({
  ariaLabel,
  icon: Icon,
}: {
  ariaLabel: string;
  icon: typeof Eye;
}) {
  return (
    <button
      aria-label={ariaLabel}
      className="grid size-12 place-items-center rounded-xl border border-[#d5dce8] bg-white text-[#5f6978] shadow-sm transition hover:bg-[#f6f8fb]"
      type="button"
    >
      <Icon aria-hidden="true" className="size-5" />
    </button>
  );
}
