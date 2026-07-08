import {
  ArrowRight,
  Loader2,
} from "lucide-react";
import { useState } from "react";
import { Button } from "../../components/ui/Button";
import type {
  CourseGenerationSettings,
  GenerationStage,
} from "../../services/openrouter";

type GenerationPageProps = {
  error?: string;
  isGenerating: boolean;
  onGenerate: (settings: CourseGenerationSettings) => void;
  stage?: GenerationStage;
};

const exampleTopics = [
  "Teach me how to make a salad",
  "Explain GDPR basics to a new hire",
  "Train cashiers to handle a return",
];

export function GenerationPage({
  error,
  isGenerating,
  onGenerate,
  stage,
}: GenerationPageProps) {
  const [topic, setTopic] = useState("Teach me how to make a salad");
  const canGenerate = topic.trim().length >= 6 && !isGenerating;

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!canGenerate) {
      return;
    }

    onGenerate({
      topic: topic.trim(),
      audienceRole: "Frontline team member",
      language: "English",
      difficulty: "new hire",
    });
  }

  return (
    <main className="h-dvh overflow-hidden bg-[#f4f6f9] text-[#171b25]">
      <header className="border-b border-[#e5e9f0] bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <img
              alt="Bounti"
              className="size-8 object-contain"
              src="/bounti-logo.svg"
            />
            <div>
              <p className="text-base font-black leading-tight">Bounti</p>
              <p className="text-xs font-bold text-[#7b8493]">Course generator</p>
            </div>
          </div>
        </div>
      </header>

      <section className="mx-auto grid h-[calc(100dvh-57px)] max-w-7xl items-start gap-8 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[minmax(0,1fr)_minmax(460px,560px)] lg:items-center lg:gap-12 lg:py-8">
        <section className="hidden min-w-0 lg:block">
          <div className="mb-7 flex items-center gap-3">
            <span className="h-px w-14 bg-[#171b25]" />
            <p className="text-xs font-black uppercase tracking-[0.18em] text-[#667085]">
              Bounti take-home prototype
            </p>
          </div>

          <h1 className="max-w-2xl text-[4.5rem] font-black leading-[0.9] text-[#111827]">
            One prompt.
            <br />
            One playable course.
          </h1>

          <p className="mt-6 max-w-xl text-xl font-semibold leading-9 text-[#5f6978]">
            Enter a training topic and generate a schema-valid lesson flow that
            opens directly in the Bounti-style editor and mobile preview.
          </p>

          <div className="mt-10 grid max-w-xl grid-cols-3 border border-[#dbe3ef] bg-white shadow-[0_18px_60px_rgba(15,23,42,0.06)]">
            {[
              ["01", "Topic"],
              ["02", "Course JSON"],
              ["03", "Story preview"],
            ].map(([step, label]) => (
              <div
                className="border-r border-[#dbe3ef] px-4 py-5 last:border-r-0"
                key={step}
              >
                <p className="text-xs font-black uppercase tracking-[0.16em] text-[#2f8de8]">
                  {step}
                </p>
                <p className="mt-2 text-sm font-black text-[#202634]">{label}</p>
              </div>
            ))}
          </div>
        </section>

        <form
          className="mx-auto flex max-h-full w-full max-w-[680px] flex-col overflow-visible border border-[#d5deea] bg-white p-4 shadow-[0_24px_80px_rgba(15,23,42,0.10)] sm:p-6 lg:mx-0 lg:max-w-none lg:p-7"
          onSubmit={handleSubmit}
        >
          <div className="mb-5 border-b border-[#e5e9f0] pb-5 lg:hidden">
            <h1 className="max-w-3xl text-[2rem] font-black leading-[0.96] text-[#111827] sm:text-5xl">
              Turn one topic into a ready course.
            </h1>
            <p className="mt-3 max-w-2xl text-sm font-semibold leading-6 text-[#687282] sm:text-base sm:leading-7">
              Generate a structured training course, then try it in the mobile
              story preview.
            </p>
          </div>

          <div className="mb-6 hidden items-start justify-between gap-5 border-b border-[#e5e9f0] pb-6 lg:flex">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.14em] text-[#7b8493]">
                Course request
              </p>
              <h2 className="mt-1 text-3xl font-black leading-tight text-[#111827]">
                What should the model teach?
              </h2>
            </div>
          </div>

          <label className="block">
            <span className="mb-2 flex items-center justify-between gap-3 text-sm font-black text-[#202634]">
              <span>Course topic</span>
              <span className="text-xs font-bold text-[#8a93a3]">
                {topic.trim().length} / 300
              </span>
            </span>
            <textarea
              className="min-h-28 w-full resize-none border border-[#cfd8e5] bg-[#fbfcfe] p-4 text-xl font-black leading-8 text-[#202634] shadow-sm outline-none transition placeholder:text-[#9aa3b2] focus:border-[#4c9df4] focus:ring-4 focus:ring-[#4c9df4]/15 sm:min-h-40"
              maxLength={300}
              onChange={(event) => setTopic(event.target.value)}
              placeholder="Teach me how to..."
              value={topic}
            />
          </label>

          <div className="mt-4 hidden lg:block">
            <p className="mb-2 text-xs font-black uppercase tracking-[0.14em] text-[#7b8493]">
              Quick examples
            </p>
            <div className="grid gap-2">
              {exampleTopics.map((example) => (
                <button
                  className={`flex min-h-10 items-center justify-between gap-3 border px-3 text-left text-sm font-black transition ${
                    topic === example
                      ? "border-[#2f8de8] bg-[#eaf4ff] text-[#171b25]"
                      : "border-[#dbe3ef] bg-white text-[#4b5565] hover:border-[#9fb0c5] hover:bg-[#f7f9fc]"
                  }`}
                  key={example}
                  onClick={() => setTopic(example)}
                  type="button"
                >
                  <span className="truncate">{example}</span>
                </button>
              ))}
            </div>
          </div>

          {error ? (
            <div className="mt-4 bg-[#fff7ed] px-4 py-3 text-sm font-bold leading-6 text-[#9a3412]">
              {error}
            </div>
          ) : null}

          {isGenerating ? (
            <div className="mt-4 border border-[#dbe3ef] bg-[#f7f9fc] px-4 py-3">
              <div className="flex items-center justify-between gap-4">
                <p className="text-xs font-black uppercase tracking-[0.14em] text-[#7b8493]">
                  Generation status
                </p>
                <p className="text-xs font-black text-[#2f8de8]">
                  {stage === "brief"
                    ? "Structuring brief"
                    : stage === "course"
                      ? "Writing course · illustrating cover"
                      : "Starting"}
                </p>
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2">
                {[
                  ["brief", "Brief"],
                  ["course", "Course"],
                  ["image", "Cover art"],
                ].map(([value, label]) => {
                  const isDone = value === "brief" && stage === "course";
                  const isActive =
                    stage === value || (value === "image" && stage === "course");

                  return (
                    <div key={value}>
                      <div
                        className={`h-1.5 ${
                          isDone
                            ? "bg-[#2f8de8]"
                            : isActive
                              ? "animate-pulse bg-[#2f8de8]"
                              : "bg-[#d5deea]"
                        }`}
                      />
                      <p
                        className={`mt-1.5 text-[10px] font-black uppercase tracking-[0.12em] ${
                          isDone || isActive ? "text-[#2f8de8]" : "text-[#9aa3b2]"
                        }`}
                      >
                        {label}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : null}

          <div className="pt-5 lg:pt-6">
            <Button
              className="min-h-[56px] w-full text-base font-black"
              disabled={!canGenerate}
              icon={
                isGenerating ? (
                  <Loader2 aria-hidden="true" className="size-5 animate-spin" />
                ) : (
                  <ArrowRight aria-hidden="true" className="size-5" />
                )
              }
              type="submit"
              variant="mobile"
            >
              {isGenerating ? "Generating schema-valid course..." : "Generate course"}
            </Button>
          </div>
        </form>
      </section>
    </main>
  );
}
