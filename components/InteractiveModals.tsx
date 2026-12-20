'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import { X, Check, ArrowRight, Play, BookOpen, BarChart3, MessageSquare } from 'lucide-react';

let openDialogCount = 0;
let prevBodyOverflow = '';
let prevHtmlOverflow = '';
let prevBodyPaddingRight = '';

function useDialogBehavior(open: boolean, onClose: () => void) {
  useEffect(() => {
    if (!open) return;

    if (openDialogCount === 0) {
      const scrollbarWidth =
        window.innerWidth - document.documentElement.clientWidth;
      prevBodyOverflow = document.body.style.overflow;
      prevHtmlOverflow = document.documentElement.style.overflow;
      prevBodyPaddingRight = document.body.style.paddingRight;

      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
      if (scrollbarWidth > 0) {
        document.body.style.paddingRight = `${scrollbarWidth}px`;
      }
    }
    openDialogCount += 1;

    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);

    return () => {
      window.removeEventListener('keydown', handleEsc);
      openDialogCount = Math.max(0, openDialogCount - 1);
      if (openDialogCount === 0) {
        document.documentElement.style.overflow = prevHtmlOverflow;
        document.body.style.overflow = prevBodyOverflow;
        document.body.style.paddingRight = prevBodyPaddingRight;
      }
    };
  }, [open, onClose]);
}

interface RegisterModalProps {
  open: boolean;
  initialPlan?: string;
  onClose: () => void;
}

export function RegisterModal({ open, initialPlan, onClose }: RegisterModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<'Student' | 'Educator'>('Student');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useDialogBehavior(open, onClose);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setError('');
    setName('');
    setEmail('');
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="register-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={resetAndClose}
            className="absolute inset-0 bg-neutral-950/45 backdrop-blur-xs"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 max-h-[calc(100dvh-2rem)] w-full max-w-[440px] overflow-y-auto overscroll-contain rounded-[26px] border border-neutral-200 bg-white p-6 shadow-2xl sm:p-7"
          >
            <button
              type="button"
              onClick={resetAndClose}
              aria-label="Close registration dialog"
              className="absolute top-5 right-5 inline-flex h-9 w-9 items-center justify-center rounded-full text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            {submitted ? (
              <div className="py-6 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                  <Check className="h-6 w-6" />
                </div>
                <h3 className="mt-4 text-[22px] font-semibold tracking-tight text-[#0A0A0A]">
                  Welcome to Vela Ai
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-neutral-500">
                  Your {role.toLowerCase()} account invitation for{' '}
                  <span className="font-medium text-neutral-800">{email}</span> is ready.
                  {initialPlan ? ` Selected plan: ${initialPlan}.` : ''}
                </p>
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="mt-6 accent-pill rounded-full px-7 py-2.5 text-[14px] font-medium text-white cursor-pointer"
                >
                  Back to Page
                </button>
              </div>
            ) : (
              <>
                <h3
                  id="register-modal-title"
                  className="text-[22px] font-semibold tracking-tight text-[#0A0A0A]"
                >
                  Start learning for free
                </h3>
                <p className="mt-1.5 text-[13px] text-neutral-500">
                  {initialPlan
                    ? `Create your account to begin with ${initialPlan}.`
                    : 'Set up your personalized study path in less than a minute.'}
                </p>

                <div className="mt-5 grid grid-cols-2 gap-1 rounded-xl bg-neutral-100 p-1">
                  {(['Student', 'Educator'] as const).map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setRole(r)}
                      className={`rounded-lg py-2 text-[13px] font-medium transition-colors cursor-pointer ${
                        role === r
                          ? 'bg-white text-[#0A0A0A] shadow-xs'
                          : 'text-neutral-600 hover:text-neutral-900'
                      }`}
                    >
                      {r}
                    </button>
                  ))}
                </div>

                <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                  <div>
                    <label
                      htmlFor="reg-name"
                      className="block text-[12px] font-medium text-neutral-700"
                    >
                      Full Name
                    </label>
                    <input
                      id="reg-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (error) setError('');
                      }}
                      placeholder="Jordan Alvarez"
                      className="mt-1.5 w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-[14px] text-[#0A0A0A] placeholder:text-neutral-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="reg-email"
                      className="block text-[12px] font-medium text-neutral-700"
                    >
                      Email Address
                    </label>
                    <input
                      id="reg-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (error) setError('');
                      }}
                      placeholder="jordan@school.edu"
                      className="mt-1.5 w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-[14px] text-[#0A0A0A] placeholder:text-neutral-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                    />
                  </div>

                  {error && (
                    <p className="text-[12px] font-medium text-red-600">{error}</p>
                  )}

                  <button
                    type="submit"
                    className="accent-pill accent-pill-hover mt-2 flex w-full items-center justify-center gap-2 rounded-full py-3 text-[14px] font-medium text-white transition-all cursor-pointer"
                  >
                    Create Account
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </form>
              </>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

const DEMO_STEPS = [
  {
    id: 'tutor',
    title: 'Adaptive Tutor',
    icon: MessageSquare,
    headline: 'Explanations that match your pace',
    description:
      'Vela breaks down challenging problems step by step, shifting examples and pacing whenever you hesitate.',
    image: '/images/classroom-whiteboard-teacher.jpg',
  },
  {
    id: 'content',
    title: 'Instant Quizzes',
    icon: BookOpen,
    headline: 'From lecture notes to active recall',
    description:
      'Paste any chapter or topic to generate balanced flashcards, comprehension checks, and discussion prompts.',
    image: '/images/classroom-smart-board.jpg',
  },
  {
    id: 'analytics',
    title: 'Mastery Insights',
    icon: BarChart3,
    headline: 'Forecast readiness before exam day',
    description:
      'Track daily streaks, spot weak concepts early, and see your projected mastery window update live.',
    image: '/images/classroom-whiteboard-teacher.jpg',
  },
];

export function DemoModal({
  open,
  onClose,
  onStartFree,
}: {
  open: boolean;
  onClose: () => void;
  onStartFree: () => void;
}) {
  const [stepIdx, setStepIdx] = useState(0);
  const current = DEMO_STEPS[stepIdx];

  useDialogBehavior(open, onClose);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="demo-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-neutral-950/50 backdrop-blur-xs"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 max-h-[calc(100dvh-2rem)] w-full max-w-[680px] overflow-y-auto overscroll-contain rounded-[26px] border border-neutral-200 bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-neutral-100 px-6 py-4">
              <div className="flex items-center gap-2">
                <Play className="h-4 w-4 fill-emerald-600 text-emerald-600" />
                <h3 id="demo-modal-title" className="text-[15px] font-semibold text-[#0A0A0A]">
                  Interactive Walkthrough
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close walkthrough dialog"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6">
              <div className="flex flex-wrap gap-2">
                {DEMO_STEPS.map((step, idx) => {
                  const Icon = step.icon;
                  const active = idx === stepIdx;
                  return (
                    <button
                      key={step.id}
                      type="button"
                      onClick={() => setStepIdx(idx)}
                      className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-medium transition-colors cursor-pointer ${
                        active
                          ? 'bg-emerald-600 text-white'
                          : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      {step.title}
                    </button>
                  );
                })}
              </div>

              <div className="relative mt-5 aspect-[16/9] overflow-hidden rounded-2xl bg-neutral-100">
                <Image
                  src={current.image}
                  alt={current.headline}
                  fill
                  sizes="(max-width: 768px) 100vw, 640px"
                  referrerPolicy="no-referrer"
                  className="object-cover"
                />
              </div>

              <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <h4 className="text-[19px] font-semibold tracking-tight text-[#0A0A0A]">
                    {current.headline}
                  </h4>
                  <p className="mt-1 max-w-[440px] text-[13px] leading-relaxed text-neutral-500">
                    {current.description}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onStartFree();
                  }}
                  className="accent-pill accent-pill-hover shrink-0 rounded-full px-6 py-2.5 text-[13px] font-medium text-white cursor-pointer whitespace-nowrap"
                >
                  Start Free
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

const PLANS = [
  {
    name: 'Starter',
    monthly: '$0',
    annual: '$0',
    description: 'Essential adaptive tutoring for individual learners.',
    features: ['1 active learning path', 'Daily concept checks', '5 quiz sets per week'],
    featured: false,
  },
  {
    name: 'Pro Learner',
    monthly: '$14',
    annual: '$11',
    description: 'Unlimited study paths, progress forecasting, and tutor chat.',
    features: ['Unlimited learning paths', 'Mastery forecast timeline', 'Unlimited flashcards & quizzes'],
    featured: true,
  },
  {
    name: 'Classroom',
    monthly: '$39',
    annual: '$32',
    description: 'Shared pacing dashboards and LMS integrations for educators.',
    features: ['Up to 40 students', 'Classroom analytics view', 'Canvas & Classroom sync'],
    featured: false,
  },
];

export function PricingModal({
  open,
  onClose,
  onSelectPlan,
}: {
  open: boolean;
  onClose: () => void;
  onSelectPlan: (plan: string) => void;
}) {
  const [annual, setAnnual] = useState(true);

  useDialogBehavior(open, onClose);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pricing-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-neutral-950/50 backdrop-blur-xs"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 max-h-[calc(100dvh-2rem)] w-full max-w-[880px] overflow-y-auto overscroll-contain rounded-[28px] border border-neutral-200 bg-white p-6 shadow-2xl sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close pricing dialog"
              className="absolute top-5 right-5 inline-flex h-9 w-9 items-center justify-center rounded-full text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="text-center">
              <h3
                id="pricing-modal-title"
                className="text-[26px] font-semibold tracking-tight text-[#0A0A0A]"
              >
                Simple plans for learners and schools
              </h3>
              <div className="mt-4 inline-flex items-center rounded-full bg-neutral-100 p-1">
                <button
                  type="button"
                  onClick={() => setAnnual(false)}
                  className={`rounded-full px-4 py-1.5 text-[12px] font-medium transition-colors cursor-pointer ${
                    !annual ? 'bg-white text-[#0A0A0A] shadow-xs' : 'text-neutral-600'
                  }`}
                >
                  Monthly
                </button>
                <button
                  type="button"
                  onClick={() => setAnnual(true)}
                  className={`rounded-full px-4 py-1.5 text-[12px] font-medium transition-colors cursor-pointer ${
                    annual ? 'bg-white text-[#0A0A0A] shadow-xs' : 'text-neutral-600'
                  }`}
                >
                  Annual (Save 20%)
                </button>
              </div>
            </div>

            <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-3">
              {PLANS.map((plan) => (
                <div
                  key={plan.name}
                  className={`flex flex-col justify-between rounded-[22px] p-6 ${
                    plan.featured
                      ? 'accent-card text-white'
                      : 'border border-neutral-200 bg-[#F8F9FA] text-[#0A0A0A]'
                  }`}
                >
                  <div>
                    <div className="text-[14px] font-semibold">{plan.name}</div>
                    <div className="mt-3 flex items-baseline gap-1">
                      <span className="text-[36px] font-semibold tracking-tight tabular-nums">
                        {annual ? plan.annual : plan.monthly}
                      </span>
                      <span
                        className={`text-[13px] ${
                          plan.featured ? 'text-white/80' : 'text-neutral-500'
                        }`}
                      >
                        / month
                      </span>
                    </div>
                    <p
                      className={`mt-2 text-[13px] leading-relaxed ${
                        plan.featured ? 'text-white/90' : 'text-neutral-500'
                      }`}
                    >
                      {plan.description}
                    </p>
                    <ul className="mt-5 space-y-2.5 text-[13px]">
                      {plan.features.map((feat) => (
                        <li key={feat} className="flex items-center gap-2">
                          <Check
                            className={`h-4 w-4 shrink-0 ${
                              plan.featured ? 'text-white' : 'text-emerald-600'
                            }`}
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onSelectPlan(plan.name);
                    }}
                    className={`mt-7 w-full rounded-full py-2.5 text-[13px] font-medium transition-colors cursor-pointer ${
                      plan.featured
                        ? 'bg-white text-[#0A0A0A] hover:bg-emerald-50'
                        : 'bg-[#0A0A0A] text-white hover:bg-neutral-800'
                    }`}
                  >
                    Choose {plan.name}
                  </button>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

export function NoticeToast({
  notice,
  onClose,
}: {
  notice: { title: string; message: string } | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(onClose, 5000);
    return () => window.clearTimeout(timer);
  }, [notice, onClose]);

  return (
    <AnimatePresence>
      {notice && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.2 }}
          className="fixed bottom-5 right-5 z-50 max-w-[360px] rounded-2xl border border-neutral-200 bg-white p-4 shadow-xl"
          role="status"
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="text-[13px] font-semibold text-[#0A0A0A]">
                {notice.title}
              </div>
              <p className="mt-1 text-[12px] leading-relaxed text-neutral-600">
                {notice.message}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Dismiss notification"
              className="shrink-0 text-neutral-400 hover:text-neutral-700 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
