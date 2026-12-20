'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Mic, ArrowUp, RotateCcw, BookOpen } from 'lucide-react';
import { SectionKicker } from './SectionKicker';

const ANALYTICS_BARS = [
  { id: 0, label: '~14 Days', topic: 'Baseline Diagnostic', height: '42%' },
  { id: 1, label: '~11 Days', topic: 'Foundations Review', height: '62%' },
  { id: 2, label: '~9 Days', topic: 'Guided Drills', height: '70%' },
  { id: 3, label: '~7 Days', topic: 'Concept Mastery', height: '84%' },
  { id: 4, label: '~5 Days', topic: 'Applied Practice', height: '74%' },
  { id: 5, label: '~3 Days', topic: 'Mock Assessment', height: '58%' },
  { id: 6, label: '~1 Day', topic: 'Final Readiness', height: '44%' },
];

const LEARNING_STEPS = [
  {
    id: 'assessment',
    title: 'Assessment',
    summary: 'Quick baseline check maps strengths and gaps in under 5 minutes.',
    align: 'self-start',
  },
  {
    id: 'concepts',
    title: 'Core Concepts',
    summary: 'Bite-sized visual lessons adapt immediately to your recall speed.',
    align: 'self-end',
  },
  {
    id: 'projects',
    title: 'Build Projects',
    summary: 'Hands-on exercises turn theory into lasting practical fluency.',
    align: 'self-center',
  },
];

const TUTORS = [
  {
    id: 'jose',
    name: 'Jose G. Porter',
    role: 'Curriculum Lead',
    avatar: '/images/avatar-2.jpg',
    align: 'self-start',
    note: 'Breaking down quadratic graphs into two clear visual checks.',
  },
  {
    id: 'perrin',
    name: 'Perrin Leclair',
    role: 'Math Mentor',
    avatar: '/images/avatar-3.jpg',
    align: 'self-end',
    note: 'Step-by-step hint ready for your calculus chain rule set.',
  },
  {
    id: 'richard',
    name: 'Richard J. Sauer',
    role: 'Physics Tutor',
    avatar: '/images/avatar-4.jpg',
    align: 'self-start',
    note: 'Comparing projectile velocity vectors across two angles.',
  },
];

const GENERATOR_MODES = ['Speaking', 'Grammar', 'Vocabulary'] as const;
type GeneratorMode = (typeof GENERATOR_MODES)[number];

const MODE_PRESETS: Record<
  GeneratorMode,
  { placeholder: string; prompts: string[]; sampleOutput: string }
> = {
  Speaking: {
    placeholder: 'Type Your Prompt Here...',
    prompts: [
      'Create a 3-question interview practice dialogue on climate innovation.',
      'Build a pronunciation drill for presenting quarterly results.',
    ],
    sampleOutput:
      'Practice Prompt: "Summarize one solution that reduces classroom energy use in 45 seconds, using two concrete metrics."',
  },
  Grammar: {
    placeholder: 'Ask for a grammar quiz or rule...',
    prompts: [
      'Explain active vs. passive voice with 3 concise classroom examples.',
      'Generate a quick punctuation check for academic essays.',
    ],
    sampleOutput:
      'Quick Check: Active — "The lab team measured the reaction." Passive — "The reaction was measured by the lab team."',
  },
  Vocabulary: {
    placeholder: 'Enter a topic for flashcards...',
    prompts: [
      'Create 3 key biology flashcards covering cell respiration.',
      'Summarize essential macroeconomics terms for exam prep.',
    ],
    sampleOutput:
      'Flashcard: "Photosynthesis" — Process where plants convert light energy into chemical energy stored in glucose.',
  },
};

const SHOWCASE_CARDS = [
  {
    id: 'adoption',
    src: '/images/classroom-smart-board.jpg',
    alt: 'Teacher presenting a science lesson titled Water in our life on a classroom smart display',
    title: 'Smart AI Adoption For Modern Education',
    subtitle: 'Smart AI Adoption For Modern Education That Empowers.',
  },
  {
    id: 'transform',
    src: '/images/classroom-whiteboard-teacher.jpg',
    alt: 'Physics teacher explaining motion diagrams on a whiteboard to engaged students',
    title: 'Transform Education By Saving Time, Inspiring',
    subtitle: 'Transform Education By Saving Time, Inspiring Creativity.',
  },
];

function ShowcaseImage({ src, alt }: { src: string; alt: string }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="flex aspect-[4/3] w-full flex-col items-center justify-center rounded-[20px] bg-gradient-to-br from-emerald-50 via-teal-50 to-neutral-100 text-emerald-700 p-6 text-center">
        <BookOpen className="h-9 w-9 mb-2 opacity-80" />
        <span className="text-[13px] font-medium text-neutral-600">{alt}</span>
      </div>
    );
  }

  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[20px]">
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 768px) 100vw, 560px"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
      />
    </div>
  );
}

export function FeaturesAndShowcase() {
  const [activeBar, setActiveBar] = useState(3);
  const [activeStep, setActiveStep] = useState('concepts');
  const [activeTutor, setActiveTutor] = useState('perrin');
  const [generatorMode, setGeneratorMode] = useState<GeneratorMode>('Speaking');
  const [promptInput, setPromptInput] = useState('');
  const [promptPresetIdx, setPromptPresetIdx] = useState(0);
  const [generatedPreview, setGeneratedPreview] = useState<string | null>(null);

  const selectedBarData = ANALYTICS_BARS[activeBar];
  const selectedStepData = LEARNING_STEPS.find((s) => s.id === activeStep);
  const selectedTutorData = TUTORS.find((t) => t.id === activeTutor);

  const handleCyclePrompt = () => {
    const presets = MODE_PRESETS[generatorMode].prompts;
    const nextIdx = (promptPresetIdx + 1) % presets.length;
    setPromptPresetIdx(nextIdx);
    setPromptInput(presets[nextIdx]);
    setGeneratedPreview(null);
  };

  const handleSubmitPrompt = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = promptInput.trim();
    if (!cleaned) {
      setGeneratedPreview(MODE_PRESETS[generatorMode].sampleOutput);
      return;
    }
    setGeneratedPreview(
      `${generatorMode} Draft Ready: "${cleaned.slice(0, 72)}${cleaned.length > 72 ? '...' : ''}" — 3 flashcards and 1 summary check created.`
    );
  };

  return (
    <div className="bg-white">
      {/* Core Intelligence Header */}
      <section
        id="lessons"
        className="mx-auto max-w-[1200px] px-6 pt-10 pb-20 sm:px-10 sm:pt-14 sm:pb-24"
      >
        <SectionKicker label="Core Intelligence" />

        <h2 className="mt-7 text-center text-balance text-[clamp(2rem,4vw,3.35rem)] font-medium leading-[1.12] tracking-[-0.03em] text-[#0A0A0A]">
          Features Tailored To Your
          <br />
          Unique <span className="text-neutral-400">Learning Style</span>
        </h2>

        {/* 2×2 Feature Bento Grid */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Card 1: Progress Analytics */}
          <article className="flex flex-col overflow-hidden rounded-[26px] border border-neutral-200/75 bg-white shadow-[0_8px_30px_-20px_rgba(0,0,0,0.08)]">
            <div className="relative flex min-h-[290px] flex-col justify-end bg-[#F7F9FA] px-7 pt-10 pb-0 overflow-hidden">
              {/* Bar Chart */}
              <div
                className="relative flex h-[210px] items-end justify-center gap-3 sm:gap-4"
                role="group"
                aria-label="Mastery forecast timeline"
              >
                {ANALYTICS_BARS.map((bar) => {
                  const isActive = bar.id === activeBar;
                  return (
                    <button
                      key={bar.id}
                      type="button"
                      onClick={() => setActiveBar(bar.id)}
                      onMouseEnter={() => setActiveBar(bar.id)}
                      aria-label={`${bar.label}: ${bar.topic}`}
                      className="group relative flex h-full w-9 sm:w-11 flex-col items-center justify-end cursor-pointer focus-visible:outline-none"
                    >
                      {isActive && (
                        <motion.div
                          layoutId="bar-label-line"
                          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                          className="absolute -top-8 flex flex-col items-center whitespace-nowrap"
                        >
                          <span className="text-[11px] font-semibold text-neutral-800 tabular-nums">
                            {bar.label}
                          </span>
                          <span className="mt-1 h-7 w-px bg-emerald-500/70" />
                        </motion.div>
                      )}
                      <div
                        style={{ height: bar.height }}
                        className={`relative w-full rounded-t-[14px] transition-all duration-300 ${
                          isActive
                            ? 'accent-bar-active'
                            : 'bg-emerald-600/12 group-hover:bg-emerald-600/22'
                        }`}
                      >
                        {isActive && (
                          <span
                            aria-hidden="true"
                            className="absolute top-3 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.95)]"
                          />
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="absolute top-4 right-5 text-[11px] font-medium text-emerald-700">
                {selectedBarData.topic}
              </div>
            </div>

            <div className="p-7">
              <h3 className="text-[18px] font-semibold tracking-tight text-[#0A0A0A]">
                Progress Analytics
              </h3>
              <p className="mt-2 max-w-[460px] text-[13px] leading-relaxed text-neutral-500">
                Predictive Insights Reveal When You&apos;ll Master Each Concept.
                Track Streaks, Identify Weak Areas, And Celebrate Breakthroughs.
              </p>
            </div>
          </article>

          {/* Card 2: Personalized Learning Path */}
          <article className="flex flex-col overflow-hidden rounded-[26px] border border-neutral-200/75 bg-white shadow-[0_8px_30px_-20px_rgba(0,0,0,0.08)]">
            <div className="relative flex min-h-[290px] flex-col justify-center bg-[#F7F9FA] px-8 py-8 sm:px-12">
              <div className="flex flex-col gap-5">
                {LEARNING_STEPS.map((step) => {
                  const isActive = step.id === activeStep;
                  return (
                    <button
                      key={step.id}
                      type="button"
                      onClick={() => setActiveStep(step.id)}
                      className={`${step.align} flex w-[210px] items-center justify-center rounded-2xl border px-6 py-4 text-[14px] font-medium transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 ${
                        isActive
                          ? 'border-emerald-300 bg-white text-emerald-800 shadow-[0_14px_30px_-14px_rgba(5,150,105,0.38)] -translate-y-0.5'
                          : 'border-neutral-200/70 bg-white/95 text-neutral-800 shadow-[0_8px_22px_-16px_rgba(0,0,0,0.14)] hover:border-emerald-200'
                      }`}
                    >
                      {step.title}
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                {selectedStepData && (
                  <motion.p
                    key={selectedStepData.id}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.16 }}
                    className="mt-5 text-center text-[12px] text-neutral-500"
                  >
                    {selectedStepData.summary}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            <div className="p-7">
              <h3 className="text-[18px] font-semibold tracking-tight text-[#0A0A0A]">
                Personalized Learning Path
              </h3>
              <p className="mt-2 max-w-[440px] text-[13px] leading-relaxed text-neutral-500">
                AI Designs A Learning Journey Tailored To Your Goals, Adapting
                In Real Time.
              </p>
            </div>
          </article>

          {/* Card 3: AI Tutor Chat */}
          <article className="flex flex-col overflow-hidden rounded-[26px] border border-neutral-200/75 bg-white shadow-[0_8px_30px_-20px_rgba(0,0,0,0.08)]">
            <div className="flex min-h-[290px] flex-col justify-center bg-[#F7F9FA] px-6 py-8 sm:px-10">
              <div className="flex flex-col gap-4">
                {TUTORS.map((tutor) => {
                  const isSelected = tutor.id === activeTutor;
                  return (
                    <button
                      key={tutor.id}
                      type="button"
                      onClick={() => setActiveTutor(tutor.id)}
                      className={`${tutor.align} flex w-full max-w-[300px] items-center gap-3.5 rounded-2xl border bg-white p-3.5 text-left transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 ${
                        isSelected
                          ? 'border-emerald-300 shadow-[0_14px_30px_-14px_rgba(5,150,105,0.34)]'
                          : 'border-neutral-200/70 shadow-[0_6px_18px_-14px_rgba(0,0,0,0.12)] hover:border-emerald-200'
                      }`}
                    >
                      <Image
                        src={tutor.avatar}
                        alt={tutor.name}
                        width={44}
                        height={44}
                        referrerPolicy="no-referrer"
                        className="h-11 w-11 shrink-0 rounded-full object-cover bg-neutral-200"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="truncate text-[13px] font-semibold text-[#0A0A0A]">
                            {tutor.name}
                          </span>
                          <span className="shrink-0 text-[11px] font-medium text-emerald-700">
                            {tutor.role}
                          </span>
                        </div>
                        <div className="mt-2 h-1.5 w-4/5 rounded-full bg-neutral-100" />
                      </div>
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                {selectedTutorData && (
                  <motion.p
                    key={selectedTutorData.id}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.16 }}
                    className="mt-5 text-center text-[12px] text-neutral-500"
                  >
                    {selectedTutorData.name}: &ldquo;{selectedTutorData.note}&rdquo;
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            <div className="p-7">
              <h3 className="text-[18px] font-semibold tracking-tight text-[#0A0A0A]">
                AI Tutor Chat
              </h3>
              <p className="mt-2 max-w-[440px] text-[13px] leading-relaxed text-neutral-500">
                Get Instant, Personalized Explanations Tailored To Your Level.
                Ask Anything And Understand With Clarity.
              </p>
            </div>
          </article>

          {/* Card 4: Smart Content Generator */}
          <article className="flex flex-col overflow-hidden rounded-[26px] border border-neutral-200/75 bg-white shadow-[0_8px_30px_-20px_rgba(0,0,0,0.08)]">
            <div className="flex min-h-[290px] flex-col items-center justify-center bg-[#F7F9FA] px-5 py-8 sm:px-8">
              <form
                onSubmit={handleSubmitPrompt}
                className="prompt-glow w-full max-w-[450px] rounded-2xl border border-neutral-200/80 p-4 shadow-[0_14px_38px_-18px_rgba(4,120,87,0.22)]"
              >
                <input
                  type="text"
                  value={promptInput}
                  onChange={(e) => {
                    setPromptInput(e.target.value);
                    if (generatedPreview) setGeneratedPreview(null);
                  }}
                  placeholder={MODE_PRESETS[generatorMode].placeholder}
                  aria-label="Study prompt input"
                  className="w-full bg-transparent pt-1 pb-8 text-[13px] text-[#0A0A0A] placeholder:text-neutral-400 focus:outline-none"
                />

                <div className="flex items-center justify-between gap-2 pt-2">
                  <div className="flex items-center gap-1.5 overflow-x-auto">
                    <button
                      type="button"
                      onClick={handleCyclePrompt}
                      title="Insert sample prompt"
                      aria-label="Insert sample prompt"
                      className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-600 hover:border-emerald-300 hover:text-emerald-700 transition-colors cursor-pointer"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>

                    {GENERATOR_MODES.map((mode) => {
                      const active = mode === generatorMode;
                      return (
                        <button
                          key={mode}
                          type="button"
                          onClick={() => {
                            setGeneratorMode(mode);
                            setGeneratedPreview(null);
                          }}
                          className={`rounded-full px-2.5 py-1 text-[11px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                            active
                              ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                              : 'text-neutral-600 hover:text-neutral-900 border border-transparent'
                          }`}
                        >
                          {mode}
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={handleCyclePrompt}
                      aria-label="Use sample voice prompt"
                      className="inline-flex h-7 w-7 items-center justify-center rounded-full text-neutral-500 hover:bg-neutral-100 hover:text-neutral-800 transition-colors cursor-pointer"
                    >
                      <Mic className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="submit"
                      aria-label="Preview generated study content"
                      className="accent-pill inline-flex h-7 w-7 items-center justify-center rounded-full text-white transition-transform hover:scale-105 active:scale-95 cursor-pointer"
                    >
                      <ArrowUp className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </form>

              <AnimatePresence>
                {generatedPreview && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    className="mt-3.5 flex w-full max-w-[450px] items-start justify-between gap-3 rounded-xl border border-emerald-200/80 bg-emerald-50/75 px-3.5 py-2.5 text-[12px] leading-snug text-emerald-950"
                  >
                    <p>{generatedPreview}</p>
                    <button
                      type="button"
                      onClick={() => {
                        setGeneratedPreview(null);
                        setPromptInput('');
                      }}
                      aria-label="Clear preview"
                      className="shrink-0 text-emerald-700 hover:text-emerald-900 cursor-pointer"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="p-7">
              <h3 className="text-[18px] font-semibold tracking-tight text-[#0A0A0A]">
                Smart Content Generator
              </h3>
              <p className="mt-2 max-w-[460px] text-[13px] leading-relaxed text-neutral-500">
                Create AI-Powered Quizzes, Flashcards, And Study Notes Instantly
                From Any Topic—Your Personal Content Engine.
              </p>
            </div>
          </article>
        </div>
      </section>

      {/* Benefits / Classroom Showcase Section */}
      <section
        id="resources"
        className="border-t border-neutral-100 bg-[#FAFAFA] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-[1200px] px-6 sm:px-10">
          <SectionKicker label="Benefits" />

          <h2 className="mt-7 text-center text-balance text-[clamp(2rem,4vw,3.35rem)] font-medium leading-[1.12] tracking-[-0.03em] text-[#0A0A0A]">
            Empowering Every Classroom
            <br />
            And <span className="text-neutral-400">Learner With AI</span>
          </h2>

          {/* 2 Large Classroom Photo Cards */}
          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
            {SHOWCASE_CARDS.map((card, idx) => (
              <motion.article
                key={card.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group rounded-[28px] border border-neutral-200/75 bg-white p-3.5 shadow-[0_12px_36px_-24px_rgba(0,0,0,0.1)]"
              >
                <div className="overflow-hidden rounded-[20px] bg-neutral-100">
                  <ShowcaseImage src={card.src} alt={card.alt} />
                </div>
                <div className="px-2.5 pt-5 pb-2.5">
                  <h3 className="text-[18px] font-semibold tracking-tight text-[#0A0A0A]">
                    {card.title}
                  </h3>
                  <p className="mt-1.5 text-[13px] text-neutral-500">
                    {card.subtitle}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
