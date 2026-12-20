'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import {
  Quote,
  ChevronLeft,
  ChevronRight,
  Check,
  Instagram,
  Youtube,
  Share2,
} from 'lucide-react';
import { SectionKicker } from './SectionKicker';

interface TestimonialsAndFooterProps {
  onOpenPricing: () => void;
  onOpenRegister: (plan?: string) => void;
  onShowNotice: (title: string, message: string) => void;
}

const TESTIMONIALS = [
  {
    id: 'claire',
    quote:
      'Driven By Clarity, Built For Consistency. My students review complex biology diagrams in half the time and arrive ready to ask deeper questions every single morning.',
    author: 'Claire Beaumont',
    role: 'AP Biology Instructor | Lyon, France',
    avatar: '/images/avatar-1.jpg',
  },
  {
    id: 'florismart',
    quote:
      'You Can Tell This Platform Was Built By Teachers Who Truly Understand Classroom Needs. Every Feature Feels Thoughtful, Practical, And Made To Support Real Teaching Challenges. Built By Teachers, Every Feature Is Designed To Make Teaching Easier And More Effective.',
    author: 'Florismart Charrette',
    role: 'High School Teacher | Boca Raton, Florida',
    avatar: '/images/avatar-4.jpg',
  },
  {
    id: 'thibaut',
    quote:
      'It Is Clear This Product Reflects Real Classroom Insight. Grading checks, targeted flashcards, and lesson pacing updates save our faculty hours every single week.',
    author: 'Thibaut Beaudoin',
    role: 'Shaping the Future of Work | Montreal, Canada',
    avatar: '/images/avatar-2.jpg',
  },
];

const COMPANY_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Plans', action: 'pricing' as const },
  { label: 'Integrations', info: 'Connects smoothly with Google Classroom, Canvas, and Schoology.' },
  { label: "What's New", info: 'Recent updates include instant diagram quizzes and multi-language pacing.' },
  { label: 'Newsroom', info: 'Press releases and educator impact studies are published quarterly.' },
  { label: 'Privacy Center', info: 'Student records remain encrypted and are never sold to third parties.' },
  { label: 'Careers', info: 'We are hiring curriculum designers and systems engineers globally.' },
];

const RESOURCE_LINKS = [
  { label: 'PD & Training', info: 'Complimentary onboarding workshops are available for school districts.' },
  { label: 'Vela Tutorials', info: 'Short step-by-step guides walk through adaptive path configuration.' },
  { label: 'Press Kit', info: 'Download brand typography specs and approved classroom photography.' },
  { label: 'Blog', info: 'Weekly essays from teachers adopting personalized tutoring methods.' },
  { label: 'Community', info: 'Join 10,000+ educators sharing verified lesson templates.' },
];

export function TestimonialsAndFooter({
  onOpenPricing,
  onOpenRegister,
  onShowNotice,
}: TestimonialsAndFooterProps) {
  const [activeIndex, setActiveIndex] = useState(1);
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const prevIndex = (activeIndex + TESTIMONIALS.length - 1) % TESTIMONIALS.length;
  const nextIndex = (activeIndex + 1) % TESTIMONIALS.length;

  const visibleOrder = [prevIndex, activeIndex, nextIndex];

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
    if (!isValid) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubscribed(true);
    setEmail('');
  };

  return (
    <div className="bg-white">
      {/* Testimonials Section */}
      <section className="overflow-hidden pt-20 pb-20 sm:pt-24 sm:pb-24">
        <div className="mx-auto max-w-[1200px] px-6 sm:px-10">
          <SectionKicker label="Testimonial" />

          <h2 className="mt-7 text-center text-balance text-[clamp(2rem,4vw,3.35rem)] font-medium leading-[1.12] tracking-[-0.03em] text-[#0A0A0A]">
            Real Stories From Learners
            <br />
            <span className="text-neutral-400">Achieving Success</span>
          </h2>
        </div>

        {/* 3-Card Spotlight Carousel Strip */}
        <div className="mx-auto mt-14 max-w-[1380px] px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-stretch">
            {visibleOrder.map((idx, pos) => {
              const item = TESTIMONIALS[idx];
              const isCenter = pos === 1;
              return (
                <motion.button
                  key={`${item.id}-${pos}`}
                  type="button"
                  layout
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Read testimonial from ${item.author}`}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className={`flex flex-col justify-between rounded-[26px] p-7 text-left transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 ${
                    isCenter
                      ? 'lg:col-span-6 accent-card text-white min-h-[290px]'
                      : 'lg:col-span-3 border border-neutral-200/75 bg-[#F6F7F8] text-[#0A0A0A] hover:border-emerald-200 min-h-[250px] lg:self-center'
                  }`}
                >
                  <div>
                    <Quote
                      className={`h-7 w-7 ${
                        isCenter ? 'fill-white/95 text-white/95' : 'fill-[#0A0A0A] text-[#0A0A0A]'
                      }`}
                      aria-hidden="true"
                    />
                    <p
                      className={`mt-5 leading-relaxed ${
                        isCenter
                          ? 'text-[14px] sm:text-[15px] text-white/95 font-normal'
                          : 'text-[13px] text-neutral-700 line-clamp-4'
                      }`}
                    >
                      {item.quote}
                    </p>
                  </div>

                  <div className="mt-8 flex items-center gap-3">
                    <Image
                      src={item.avatar}
                      alt={item.author}
                      width={40}
                      height={40}
                      referrerPolicy="no-referrer"
                      className={`h-10 w-10 shrink-0 rounded-full object-cover ${
                        isCenter ? 'ring-2 ring-white/40' : 'ring-2 ring-white'
                      }`}
                    />
                    <div className="min-w-0">
                      <div
                        className={`truncate text-[13px] font-semibold ${
                          isCenter ? 'text-white' : 'text-[#0A0A0A]'
                        }`}
                      >
                        {item.author}
                      </div>
                      <div
                        className={`truncate text-[11px] ${
                          isCenter ? 'text-white/80' : 'text-neutral-500'
                        }`}
                      >
                        {item.role}
                      </div>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Subtle Carousel Controls */}
          <div className="mt-8 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setActiveIndex(prevIndex)}
              aria-label="Previous testimonial"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 text-neutral-700 hover:border-emerald-300 hover:text-emerald-700 transition-colors cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <div className="flex items-center gap-1.5" role="tablist" aria-label="Testimonials">
              {TESTIMONIALS.map((t, idx) => (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIndex}
                  aria-label={`View story from ${t.author}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-1.5 rounded-full transition-all duration-200 cursor-pointer ${
                    idx === activeIndex ? 'w-6 bg-emerald-600' : 'w-1.5 bg-neutral-300 hover:bg-neutral-400'
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => setActiveIndex(nextIndex)}
              aria-label="Next testimonial"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 text-neutral-700 hover:border-emerald-300 hover:text-emerald-700 transition-colors cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Footer with Dreamy Emerald-Teal Atmospheric Glow */}
      <footer className="footer-atmosphere relative overflow-hidden pt-20 pb-8 text-[#0A0A0A] sm:pt-24">
        <div className="relative z-10 mx-auto max-w-[1200px] px-6 sm:px-10">
          {/* Quiet Kicker Tag */}
          <div className="inline-flex items-center rounded-lg bg-white/75 px-3.5 py-1.5 text-[12px] font-medium text-neutral-700 shadow-xs backdrop-blur-sm">
            Every Detail Built With Teachers In Mind
          </div>

          <h2 className="mt-6 max-w-[780px] text-balance text-[clamp(2.2rem,4.6vw,3.75rem)] font-medium leading-[1.08] tracking-[-0.03em] text-[#0A0A0A]">
            Designed By Educators Who
            <br />
            <span className="text-neutral-500">Understand Teaching</span>
          </h2>

          {/* Main Footer Grid */}
          <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Newsletter Column */}
            <div className="lg:col-span-5">
              <h3 className="text-[18px] font-semibold tracking-tight text-[#0A0A0A]">
                Subscribe On Newsletter
              </h3>
              <p className="mt-2 max-w-[360px] text-[13px] leading-relaxed text-neutral-700">
                Stay Ahead With Our Newsletter. Get Updates, Tips, And Insights
                Delivered To You.
              </p>

              <form onSubmit={handleSubscribe} noValidate className="mt-6 max-w-[400px]">
                <div className="flex items-center rounded-full border border-white/60 bg-white/35 p-1.5 backdrop-blur-md shadow-[0_8px_24px_-12px_rgba(6,78,59,0.22)]">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError('');
                      if (subscribed) setSubscribed(false);
                    }}
                    placeholder="Enter Your Email"
                    aria-label="Email address for newsletter"
                    className="min-w-0 flex-1 bg-transparent px-4 py-2 text-[13px] text-[#0A0A0A] placeholder:text-neutral-700/75 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="inline-flex h-10 shrink-0 items-center justify-center rounded-full bg-white px-6 text-[13px] font-medium text-[#0A0A0A] shadow-xs transition-colors hover:bg-emerald-50 cursor-pointer whitespace-nowrap"
                  >
                    {subscribed ? 'Joined' : 'Subscribe'}
                  </button>
                </div>

                <AnimatePresence mode="wait">
                  {error && (
                    <motion.p
                      key="err"
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="mt-2 pl-3 text-[12px] font-medium text-red-800"
                    >
                      {error}
                    </motion.p>
                  )}
                  {subscribed && (
                    <motion.p
                      key="ok"
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="mt-2 flex items-center gap-1.5 pl-3 text-[12px] font-medium text-emerald-950"
                    >
                      <Check className="h-3.5 w-3.5" />
                      Thanks for subscribing to Vela Ai updates.
                    </motion.p>
                  )}
                </AnimatePresence>
              </form>
            </div>

            {/* Company Links */}
            <div className="lg:col-span-3 lg:col-start-7">
              <h3 className="text-[14px] font-semibold text-[#0A0A0A]">Company</h3>
              <ul className="mt-4 space-y-2.5 text-[13px] text-neutral-700">
                {COMPANY_LINKS.map((link) => (
                  <li key={link.label}>
                    {link.href ? (
                      <a
                        href={link.href}
                        className="transition-colors hover:text-[#0A0A0A]"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          if (link.action === 'pricing') {
                            onOpenPricing();
                          } else if (link.info) {
                            onShowNotice(link.label, link.info);
                          }
                        }}
                        className="transition-colors hover:text-[#0A0A0A] cursor-pointer"
                      >
                        {link.label}
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources Links */}
            <div className="lg:col-span-3">
              <h3 className="text-[14px] font-semibold text-[#0A0A0A]">
                Resources And Community
              </h3>
              <ul className="mt-4 space-y-2.5 text-[13px] text-neutral-700">
                {RESOURCE_LINKS.map((link) => (
                  <li key={link.label}>
                    <button
                      type="button"
                      onClick={() => onShowNotice(link.label, link.info)}
                      className="transition-colors hover:text-[#0A0A0A] cursor-pointer"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom Legal & Social Bar */}
          <div className="mt-20 flex flex-col gap-5 border-t border-white/25 pt-7 text-[12px] text-white sm:flex-row sm:items-center sm:justify-between">
            <p className="text-white/95 drop-shadow-[0_1px_4px_rgba(6,78,59,0.28)]">
              © 2026 Vela Ai All rights reserved
            </p>

            <div className="flex items-center gap-3">
              <span className="text-white/90 drop-shadow-[0_1px_4px_rgba(6,78,59,0.28)]">
                Follow Us On
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    onShowNotice('Instagram', 'Follow @velaai.learn for daily study tips.')
                  }
                  aria-label="Follow Vela Ai on Instagram"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/35 bg-white/15 text-white backdrop-blur-sm transition-colors hover:bg-white/25 cursor-pointer"
                >
                  <Instagram className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onShowNotice('Share', 'Share Vela Ai with your study group or faculty.')
                  }
                  aria-label="Share Vela Ai"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/35 bg-white/15 text-white backdrop-blur-sm transition-colors hover:bg-white/25 cursor-pointer"
                >
                  <Share2 className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onShowNotice('YouTube', 'Watch classroom walkthroughs on our YouTube channel.')
                  }
                  aria-label="Follow Vela Ai on YouTube"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/35 bg-white/15 text-white backdrop-blur-sm transition-colors hover:bg-white/25 cursor-pointer"
                >
                  <Youtube className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <div className="flex items-center gap-5 text-white/95 drop-shadow-[0_1px_4px_rgba(6,78,59,0.28)]">
              <button
                type="button"
                onClick={() =>
                  onShowNotice(
                    'Privacy Policy',
                    'Vela Ai processes learner progress securely and honors full institutional data ownership.'
                  )
                }
                className="hover:underline cursor-pointer whitespace-nowrap"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() =>
                  onShowNotice(
                    'Terms Of Use',
                    'By using Vela Ai, educators and students agree to our fair academic integrity guidelines.'
                  )
                }
                className="hover:underline cursor-pointer whitespace-nowrap"
              >
                Terms Of Use
              </button>
              <button
                type="button"
                onClick={() => onOpenRegister()}
                className="hidden xl:inline hover:underline cursor-pointer whitespace-nowrap"
              >
                Get Started
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
