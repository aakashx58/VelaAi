'use client';

import { useState, useCallback } from 'react';
import { SiteHeader } from '@/components/SiteHeader';
import { HeroAndMetrics } from '@/components/HeroAndMetrics';
import { FeaturesAndShowcase } from '@/components/FeaturesAndShowcase';
import { TestimonialsAndFooter } from '@/components/TestimonialsAndFooter';
import {
  RegisterModal,
  DemoModal,
  PricingModal,
  NoticeToast,
} from '@/components/InteractiveModals';

export default function HomePage() {
  const [registerOpen, setRegisterOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<string | undefined>();
  const [demoOpen, setDemoOpen] = useState(false);
  const [pricingOpen, setPricingOpen] = useState(false);
  const [notice, setNotice] = useState<{ title: string; message: string } | null>(null);

  const openRegister = useCallback((plan?: string) => {
    setSelectedPlan(plan);
    setRegisterOpen(true);
  }, []);

  const showNotice = useCallback((title: string, message: string) => {
    setNotice({ title, message });
  }, []);

  return (
    <main className="min-h-screen bg-white">
      <SiteHeader
        onOpenRegister={openRegister}
        onOpenPricing={() => setPricingOpen(true)}
      />

      <HeroAndMetrics
        onOpenRegister={openRegister}
        onOpenDemo={() => setDemoOpen(true)}
      />

      <FeaturesAndShowcase />

      <TestimonialsAndFooter
        onOpenPricing={() => setPricingOpen(true)}
        onOpenRegister={openRegister}
        onShowNotice={showNotice}
      />

      <RegisterModal
        open={registerOpen}
        initialPlan={selectedPlan}
        onClose={() => setRegisterOpen(false)}
      />
      <DemoModal
        open={demoOpen}
        onClose={() => setDemoOpen(false)}
        onStartFree={() => openRegister('Free Starter')}
      />
      <PricingModal
        open={pricingOpen}
        onClose={() => setPricingOpen(false)}
        onSelectPlan={(plan) => openRegister(plan)}
      />
      <NoticeToast notice={notice} onClose={() => setNotice(null)} />
    </main>
  );
}
