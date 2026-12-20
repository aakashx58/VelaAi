'use client';

import Image from 'next/image';
import { motion } from 'motion/react';
import { Star, Play, Lightbulb, ArrowLeft } from 'lucide-react';
import { SectionKicker } from './SectionKicker';

interface HeroAndMetricsProps {
  onOpenRegister: (plan?: string) => void;
  onOpenDemo: () => void;
}

const STUDENT_AVATARS = [
  { src: '/images/avatar-1.jpg', alt: 'Hannah Lin, student' },
  { src: '/images/avatar-2.jpg', alt: 'Daniel Ortiz, student' },
  { src: '/images/avatar-3.jpg', alt: 'Priya Menon, educator' },
  { src: '/images/avatar-4.jpg', alt: 'Samir Patel, educator' },
];

const METRICS = [
  {
    id: 'learners',
    label: 'Learning Curve',
    value: '2.4M',
    caption: 'Guiding learners across every time zone.',
    featured: false,
    offsetClass: 'lg:mt-16',
  },
  {
    id: 'mastery',
    label: 'Faster Skill Mastery',
    value: '92%',
    caption: 'Accelerate comprehension with adaptive pacing.',
    featured: false,
    offsetClass: 'lg:mt-8',
  },
  {
    id: 'accuracy',
    label: 'Personalized Accuracy',
    value: '180+',
    caption: 'Learning paths calibrated to individual goals.',
    featured: true,
    offsetClass: 'lg:mt-0',
  },
  {
    id: 'questions',
    label: 'Questions Answered',
    value: '1M+',
    caption: 'Resolved with clarity, speed, and precision.',
    featured: false,
    offsetClass: 'lg:mt-2',
  },
];

export function HeroAndMetrics({
  onOpenRegister,
  onOpenDemo,
}: HeroAndMetricsProps) {
  return (
    <div className="bg-white">

      {/* Hero Section */}
      <section
        id="top"
        className="relative mx-auto max-w-[1360px] overflow-x-clip px-4 pt-2 pb-10 sm:px-8 sm:pt-4 sm:pb-12"
      >
        <div className="relative mx-auto max-w-[1260px]">
          {/* Left Shoulder: Student Avatar Stack + Rating */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-20 mb-6 flex flex-col items-start gap-2 sm:mb-0 lg:absolute lg:top-8 lg:left-0"
          >
            <div className="flex items-center -space-x-2.5">
              {STUDENT_AVATARS.map((avatar) => (
                <Image
                  key={avatar.src}
                  src={avatar.src}
                  alt={avatar.alt}
                  width={36}
                  height={36}
                  referrerPolicy="no-referrer"
                  className="h-9 w-9 rounded-full object-cover ring-2 ring-white bg-neutral-200"
                />
              ))}
            </div>
            <div
              className="flex items-center gap-0.5 text-emerald-500"
              aria-label="Rated 4.9 out of 5 stars"
            >
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className="h-3.5 w-3.5 fill-emerald-500 text-emerald-500"
                />
              ))}
            </div>
            <p className="text-[12px] font-medium text-neutral-500">
              Rated 4.9 By 10,000+ Students
            </p>
          </motion.div>

          {/* Right Shoulder: Quiet Summary Copy */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-20 mb-6 max-w-[230px] text-[13px] leading-relaxed text-neutral-500 sm:ml-auto lg:absolute lg:top-6 lg:right-0 lg:mb-0 lg:text-right"
          >
            Save Time, Learn Faster, And Unlock Your Full Potential With
            Intelligent Learning.
          </motion.p>

          {/* Stepped Fluted Emerald-Teal Cross Silhouette + Foreground Copy */}
          <div className="relative mx-auto flex min-h-[430px] w-full max-w-[820px] items-center justify-center sm:min-h-[520px] md:min-h-[570px]">
            {/* Crisp Stepped Vertical Column Architecture (mirrors reference cross/skyline shape) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
            >
              {/* Soft outer ambient aura */}
              <div
                className="absolute inset-x-[4%] inset-y-[6%] opacity-45 blur-[42px]"
                style={{
                  background:
                    'radial-gradient(50% 50% at 50% 52%, #059669 0%, #10B981 45%, rgba(52,211,153,0) 100%)',
                }}
              />

              {/* Geometric 5-Step Fluted Glass Silhouette */}
              <div
                className="absolute inset-0 blur-[7px] sm:blur-[9px]"
                style={{
                  maskImage:
                    'linear-gradient(to bottom, transparent 0%, black 7%, black 92%, transparent 100%)',
                  WebkitMaskImage:
                    'linear-gradient(to bottom, transparent 0%, black 7%, black 92%, transparent 100%)',
                }}
              >
                {/* Step 1: Outer Left & Right shortest shoulder bars */}
                <div
                  className="absolute left-0 top-[24%] bottom-[22%] w-[16%] rounded-[6px]"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(110,231,183,0.9) 0%, rgba(52,211,153,0.92) 32%, rgba(16,185,129,0.92) 68%, rgba(5,150,105,0.85) 100%)',
                  }}
                />
                <div
                  className="absolute right-0 top-[24%] bottom-[22%] w-[16%] rounded-[6px]"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(110,231,183,0.9) 0%, rgba(52,211,153,0.92) 32%, rgba(16,185,129,0.92) 68%, rgba(5,150,105,0.85) 100%)',
                  }}
                />

                {/* Step 2: Inner Left & Right taller stepped bars */}
                <div
                  className="absolute left-[13%] top-[10%] bottom-[13%] w-[20%] rounded-[6px]"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(52,211,153,0.95) 0%, rgba(16,185,129,0.96) 35%, rgba(5,150,105,0.96) 72%, rgba(4,120,87,0.92) 100%)',
                  }}
                />
                <div
                  className="absolute right-[13%] top-[10%] bottom-[13%] w-[20%] rounded-[6px]"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(52,211,153,0.95) 0%, rgba(16,185,129,0.96) 35%, rgba(5,150,105,0.96) 72%, rgba(4,120,87,0.92) 100%)',
                  }}
                />

                {/* Step 3: Tallest Wide Center Core with distinct vertical panel bands */}
                <div className="absolute left-[29%] right-[29%] top-0 bottom-0 flex overflow-hidden rounded-[6px]">
                  <div
                    className="h-full flex-1"
                    style={{
                      background:
                        'linear-gradient(180deg, #34D399 0%, #10B981 26%, #059669 62%, #065F46 100%)',
                    }}
                  />
                  <div
                    className="h-full flex-[1.15]"
                    style={{
                      background:
                        'linear-gradient(180deg, #6EE7B7 0%, #059669 30%, #047857 68%, #064E3B 100%)',
                    }}
                  />
                  <div
                    className="h-full flex-[1.1]"
                    style={{
                      background:
                        'linear-gradient(180deg, #34D399 0%, #0D9488 28%, #047857 66%, #065F46 100%)',
                    }}
                  />
                  <div
                    className="h-full flex-1"
                    style={{
                      background:
                        'linear-gradient(180deg, #6EE7B7 0%, #10B981 26%, #059669 64%, #064E3B 100%)',
                    }}
                  />
                </div>
              </div>

              {/* Lower crisp ribbed vertical panel accent (mirrors bottom striped depth in reference) */}
              <div
                className="absolute left-[29%] right-[29%] bottom-[2%] h-[34%] opacity-70"
                style={{
                  backgroundImage:
                    'linear-gradient(to bottom, transparent 0%, rgba(4,120,87,0.28) 38%, rgba(6,78,59,0.58) 100%), repeating-linear-gradient(90deg, rgba(255,255,255,0.16) 0px, rgba(255,255,255,0.16) 2px, transparent 2px, transparent 62px)',
                  maskImage:
                    'linear-gradient(to bottom, transparent 0%, black 32%, black 78%, transparent 100%)',
                  WebkitMaskImage:
                    'linear-gradient(to bottom, transparent 0%, black 32%, black 78%, transparent 100%)',
                }}
              />

              {/* Subtle fine vertical light fluting across the whole shape */}
              <div
                className="absolute inset-x-[2%] inset-y-[4%] opacity-22 mix-blend-overlay"
                style={{
                  backgroundImage:
                    'repeating-linear-gradient(90deg, rgba(255,255,255,0.45) 0px, rgba(255,255,255,0.45) 1px, transparent 1px, transparent 10px)',
                  maskImage:
                    'radial-gradient(62% 58% at 50% 50%, black 42%, transparent 96%)',
                  WebkitMaskImage:
                    'radial-gradient(62% 58% at 50% 50%, black 42%, transparent 96%)',
                }}
              />

              {/* Soft outer white feather right at the extreme edges */}
              <div className="absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-white/80 to-transparent" />
              <div className="absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-white/80 to-transparent" />
            </div>

            {/* Foreground Centered Hero Typography */}
            <div className="relative z-10 flex max-w-[680px] flex-col items-center px-6 py-12 text-center">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="mb-5 inline-flex items-center rounded-[10px] border border-white/40 bg-white/15 px-4 py-1.5 text-[12px] font-medium tracking-wide text-white backdrop-blur-md"
              >
                Intelligence That Accelerates Your Growth
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="text-balance text-[clamp(2.25rem,5.2vw,4.15rem)] font-medium leading-[1.09] tracking-[-0.03em] text-white drop-shadow-[0_2px_16px_rgba(6,78,59,0.22)]"
              >
                Learn Without Limits
                <br />
                <span className="relative inline-block pb-3">
                  With Your AI Tutor
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 380 14"
                    fill="none"
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute -bottom-0.5 left-0 h-[10px] w-full text-white/95"
                  >
                    <path
                      d="M3 10.5C95 3.2 265 2.4 377 9.5"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
                className="mt-4 max-w-[440px] text-[13.5px] leading-relaxed text-white/90 sm:text-[14.5px]"
              >
                Experience A New Era Of Learning Where Intelligent Guidance,
                Personalized Insights, And Limitless Knowledge.
              </motion.p>

              {/* Primary & Secondary CTAs — Rounded Rectangles matching reference */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="mt-8 flex flex-wrap items-center justify-center gap-3.5"
              >
                <button
                  type="button"
                  onClick={() => onOpenRegister('Free Starter')}
                  className="inline-flex h-12 items-center justify-center rounded-[14px] bg-white px-7 text-[14px] font-medium text-[#0A0A0A] shadow-[0_12px_28px_-6px_rgba(6,78,59,0.34)] transition-all duration-200 hover:bg-emerald-50 active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-emerald-700"
                >
                  Start Learning For Free
                </button>

                <button
                  type="button"
                  onClick={onOpenDemo}
                  className="inline-flex h-12 items-center justify-center gap-2.5 rounded-[14px] border border-white/55 bg-white/16 px-7 text-[14px] font-medium text-white backdrop-blur-md transition-all duration-200 hover:bg-white/25 active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-emerald-700"
                >
                  Watch Demo
                  <Play className="h-3.5 w-3.5 fill-white text-white" />
                </button>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Press Logo Strip */}
      <div className="border-y border-neutral-200/80 bg-white">
        <div className="mx-auto grid max-w-[1280px] grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-neutral-200/80">
          {/* WIRED */}
          <div className="flex h-20 items-center justify-center px-6 text-[#0A0A0A]">
            <div className="flex items-center gap-[3px] text-[13px] font-bold tracking-widest">
              {['W', 'I', 'R', 'E', 'D'].map((char, idx) => (
                <span
                  key={char}
                  className={`inline-flex h-5 w-5 items-center justify-center border border-[#0A0A0A] leading-none ${
                    idx % 2 === 0
                      ? 'bg-[#0A0A0A] text-white'
                      : 'bg-white text-[#0A0A0A]'
                  }`}
                >
                  {char}
                </span>
              ))}
            </div>
          </div>

          {/* BBC */}
          <div className="flex h-20 items-center justify-center px-6">
            <div className="flex items-center gap-1 text-[14px] font-bold tracking-wide">
              {['B', 'B', 'C'].map((char, idx) => (
                <span
                  key={idx}
                  className="inline-flex h-6 w-6 items-center justify-center bg-[#0A0A0A] text-white leading-none"
                >
                  {char}
                </span>
              ))}
            </div>
          </div>

          {/* The Guardian */}
          <div className="flex h-20 items-center justify-center px-6">
            <span className="font-serif text-[19px] font-bold leading-[0.9] tracking-tight text-[#0A0A0A] text-center">
              The
              <br />
              Guardian
            </span>
          </div>

          {/* QUARTZ */}
          <div className="flex h-20 items-center justify-center px-6">
            <span className="text-[15px] font-semibold tracking-[0.26em] text-[#0A0A0A]">
              QUARTZ
            </span>
          </div>

          {/* THE TIMES */}
          <div className="col-span-2 sm:col-span-1 flex h-20 items-center justify-center px-6">
            <span className="font-serif text-[15px] font-bold tracking-[0.14em] text-[#0A0A0A] border-b border-[#0A0A0A]/70 pb-0.5 whitespace-nowrap">
              THE TIMES
            </span>
          </div>
        </div>
      </div>

      {/* Why Choose Us & Staggered Metrics Section */}
      <section
        id="about"
        className="mx-auto max-w-[1200px] px-6 py-24 sm:px-10 sm:py-28"
      >
        <SectionKicker label="Why Choose Us" />

        {/* Asymmetric Split Heading */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2 className="text-balance text-[clamp(2.25rem,4.4vw,3.65rem)] font-medium leading-[1.08] tracking-[-0.03em] text-[#0A0A0A]">
              Redefining Education
              <br />
              Through Hyper
              <br />
              <span className="text-neutral-400">Personalized AI</span>
            </h2>
          </div>

          <div className="lg:col-span-5 lg:pb-2">
            <p className="max-w-[380px] text-[14px] leading-relaxed text-neutral-500">
              Step Into The Future Of Learning. Our Intelligent Algorithms Adapt
              To Your Unique Pace, Cutting Down Your Learning Curve And
              Maximizing Your Growth.
            </p>
            <div className="mt-6 flex items-center text-neutral-300" aria-hidden="true">
              <ArrowLeft className="h-4 w-4 shrink-0" />
              <span className="h-px flex-1 bg-neutral-200" />
            </div>
          </div>
        </div>

        {/* 4 Staggered Metric Cards */}
        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:items-start">
          {METRICS.map((metric, idx) => (
            <motion.article
              key={metric.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.42,
                delay: idx * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`flex min-h-[250px] flex-col justify-between rounded-[22px] p-6 transition-transform duration-200 hover:-translate-y-1 ${
                metric.offsetClass
              } ${
                metric.featured
                  ? 'accent-card text-white'
                  : 'border border-neutral-200/75 bg-[#F6F7F8] text-[#0A0A0A]'
              }`}
            >
              <div>
                <div className="flex items-center gap-2 text-[12px] font-medium">
                  <span
                    aria-hidden="true"
                    className={`h-2 w-2 rounded-full ${
                      metric.featured ? 'bg-white' : 'bg-emerald-600'
                    }`}
                  />
                  <span className={metric.featured ? 'text-white/95' : 'text-neutral-700'}>
                    {metric.label}
                  </span>
                </div>

                <div className="mt-12 text-[clamp(2.5rem,3.4vw,3.15rem)] font-medium tracking-[-0.03em] tabular-nums leading-none">
                  {metric.value}
                </div>
              </div>

              <div
                className={`mt-6 flex items-end justify-between gap-3 border-t pt-4 ${
                  metric.featured ? 'border-white/25' : 'border-neutral-200/90'
                }`}
              >
                <p
                  className={`text-[12px] leading-snug ${
                    metric.featured ? 'text-white/90' : 'text-neutral-500'
                  }`}
                >
                  {metric.caption}
                </p>
                <Lightbulb
                  className={`h-4 w-4 shrink-0 ${
                    metric.featured ? 'text-white/80' : 'text-neutral-400'
                  }`}
                  aria-hidden="true"
                />
              </div>
            </motion.article>
          ))}
        </div>
      </section>
    </div>
  );
}
