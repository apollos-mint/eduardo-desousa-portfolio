'use client';

import React from 'react';
import ImperiaHeader from './ImperiaHeader';
import ImperiaHero from './ImperiaHero';
import ImperiaTrustStrip from './ImperiaTrustStrip';
import ImperiaPlanningTabs from './ImperiaPlanningTabs';
import ImperiaBentoGrid from './ImperiaBentoGrid';
import ImperiaCaseCarousel from './ImperiaCaseCarousel';
import ImperiaFooter from './ImperiaFooter';

interface ImperiaHomeHubProps {
  initialLanguage?: string;
}

export default function ImperiaHomeHub({ initialLanguage = 'es' }: ImperiaHomeHubProps) {
  return (
    <div className="min-h-screen w-full max-w-full overflow-x-hidden touch-pan-y bg-[#030407] text-white flex flex-col font-sans selection:bg-sky-500/30 selection:text-white">
      {/* 1. Header with Mega-Dropdowns */}
      <ImperiaHeader currentLang={initialLanguage} />

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col w-full max-w-full overflow-x-hidden">
        {/* 2. Hero with Background Video & AI Triage Prompt */}
        <ImperiaHero lang={initialLanguage} />

        {/* 3. Social Proof & Verified Track Record Marquee */}
        <ImperiaTrustStrip lang={initialLanguage} />

        {/* 4. Interactive 3-Pillar Planning Tabs & Dynamic Cockpits */}
        <ImperiaPlanningTabs lang={initialLanguage} />

        {/* 5. Bento Grid of Differentiators */}
        <ImperiaBentoGrid lang={initialLanguage} />

        {/* 6. Real Industrial Case Studies */}
        <ImperiaCaseCarousel lang={initialLanguage} />
      </main>

      {/* 7. Footer */}
      <ImperiaFooter lang={initialLanguage} />
    </div>
  );
}
