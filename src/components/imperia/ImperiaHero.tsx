'use client';

import React, { useRef, useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { Shield, ChevronRight } from 'lucide-react';
import RotatingText from './RotatingText';
import HomeHeroPrompt from './HomeHeroPrompt';
import ScrollReveal from '@/components/ui/ScrollReveal';
import { getImperiaCopy } from '@/data/imperia-locales';

interface ImperiaHeroProps {
  lang?: string;
}

const HERO_CLIPS = [
  { src: '/videos/stock-manufacturing.mp4', scaleClass: 'scale-[1.03]', poster: '/videos/stock-poster.jpg' },
  { src: '/videos/stock-dashboard-graph.mp4', scaleClass: 'scale-[1.05]' },
  { src: '/videos/stock-port-logistics.mp4', scaleClass: 'scale-[1.06]' },
  { src: '/videos/stock-semiconductor-pcb.mp4', scaleClass: 'scale-[1.04]' },
  { src: '/videos/stock-warehouse-audit.mp4', scaleClass: 'scale-[1.04]' },
  { src: '/videos/stock-cargo-terminal.mp4', scaleClass: 'scale-[1.03]' },
  { src: '/videos/stock-systems-engineering.mp4', scaleClass: 'scale-[1.05]' },
  { src: '/videos/stock-plant-aerial.mp4', scaleClass: 'scale-[1.02]' },
] as const;

const ROTATE_INTERVAL_MS = 4800;
const FADE_DURATION_MS = 900;

export default function ImperiaHero({ lang = 'es' }: ImperiaHeroProps) {
  const t = getImperiaCopy(lang).hero;
  const videoRefs = useRef<[HTMLVideoElement | null, HTMLVideoElement | null]>([null, null]);
  const preloadTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [activeClip, setActiveClip] = useState(0);
  const [activeSlot, setActiveSlot] = useState<0 | 1>(0);
  const [slotClips, setSlotClips] = useState<[number, number]>([0, 1]);

  const switchToClip = useCallback(
    (targetIdx: number) => {
      if (targetIdx === activeClip) return;
      const nextSlot: 0 | 1 = activeSlot === 0 ? 1 : 0;

      if (preloadTimerRef.current) {
        clearTimeout(preloadTimerRef.current);
        preloadTimerRef.current = null;
      }

      setSlotClips((prev) => {
        if (prev[nextSlot] === targetIdx) return prev;
        const updated: [number, number] = [...prev] as [number, number];
        updated[nextSlot] = targetIdx;
        return updated;
      });
      setActiveSlot(nextSlot);
      setActiveClip(targetIdx);
    },
    [activeClip, activeSlot],
  );

  // Auto-rotate background stock clips every 4800ms
  useEffect(() => {
    const timer = setInterval(() => {
      switchToClip((activeClip + 1) % HERO_CLIPS.length);
    }, ROTATE_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [activeClip, switchToClip]);

  // Double-buffered playback sync: start active slot, pause & preload following clip into hidden slot
  useEffect(() => {
    const activeVid = videoRefs.current[activeSlot];
    const inactiveSlot: 0 | 1 = activeSlot === 0 ? 1 : 0;
    const inactiveVid = videoRefs.current[inactiveSlot];

    if (activeVid) {
      activeVid.currentTime = 0;
      activeVid.play().catch(() => {});
    }

    preloadTimerRef.current = setTimeout(() => {
      if (inactiveVid) {
        inactiveVid.pause();
      }
      const nextPreloadClip = (activeClip + 1) % HERO_CLIPS.length;
      setSlotClips((prev) => {
        if (prev[inactiveSlot] === nextPreloadClip) return prev;
        const updated: [number, number] = [...prev] as [number, number];
        updated[inactiveSlot] = nextPreloadClip;
        return updated;
      });
    }, FADE_DURATION_MS);

    return () => {
      if (preloadTimerRef.current) {
        clearTimeout(preloadTimerRef.current);
        preloadTimerRef.current = null;
      }
    };
  }, [activeSlot, activeClip]);

  return (
    <section className="relative min-h-[80vh] sm:min-h-[86vh] w-full max-w-full flex flex-col justify-center items-center overflow-hidden pt-24 pb-14 sm:pb-18 px-4 sm:px-6 lg:px-8 bg-[#030407]">
      {/* 2-Slot Double-Buffered HD Stock Video Engine with Seamless Bottom Alpha Mask */}
      <div
        className="absolute inset-0 z-0 overflow-hidden pointer-events-none bg-[#030407] [mask-image:linear-gradient(to_bottom,#000_0%,#000_46%,rgba(0,0,0,0.82)_62%,rgba(0,0,0,0.48)_76%,rgba(0,0,0,0.16)_88%,rgba(0,0,0,0.03)_95%,transparent_100%)]"
        aria-hidden="true"
      >
        {([0, 1] as const).map((slotIdx) => {
          const clipIdx = slotClips[slotIdx];
          const clip = HERO_CLIPS[clipIdx];
          const isForeground = slotIdx === activeSlot;
          return (
            <video
              key={slotIdx}
              ref={(el) => {
                videoRefs.current[slotIdx] = el;
              }}
              src={clip.src}
              autoPlay={isForeground}
              loop
              muted
              playsInline
              preload="auto"
              poster={'poster' in clip ? clip.poster : undefined}
              className={`absolute inset-0 w-full h-full object-cover transition-all duration-[900ms] ease-out will-change-transform ${
                isForeground
                  ? `opacity-100 z-[1] ${clip.scaleClass}`
                  : 'opacity-0 z-0 scale-105'
              }`}
            />
          );
        })}
      </div>

      {/* Imperia-Style Multi-Stop Obsidian Velvet Scrims */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          background:
            'linear-gradient(to bottom, rgba(3,4,7,0.34) 0%, rgba(3,4,7,0.26) 28%, rgba(3,4,7,0.52) 56%, rgba(3,4,7,0.84) 78%, rgba(3,4,7,0.97) 91%, #030407 100%)',
        }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(3,4,7,0.48)_100%)] z-[1] pointer-events-none"
        aria-hidden="true"
      />

      {/* Hero Content */}
      <div className="relative z-10 w-full max-w-5xl mx-auto flex flex-col items-center text-center space-y-6">
        {/* Eyebrow Pill */}
        <ScrollReveal variant="blur-up" delay={0} duration={650} immediate>
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-neutral-950/80 border border-white/15 text-neutral-200 text-xs font-mono uppercase tracking-widest backdrop-blur-md shadow-lg">
            <Shield className="w-3.5 h-3.5 text-sky-400" />
            <span>{t.eyebrow}</span>
          </div>
        </ScrollReveal>

        {/* Dynamic Main Headline */}
        <ScrollReveal variant="blur-up" delay={90} duration={750} immediate>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.15] max-w-4xl drop-shadow-md">
            {t.headlinePrefix}{' '}
            <br className="hidden sm:inline" />
            <RotatingText words={t.rotatingPhrases} />
          </h1>
        </ScrollReveal>

        {/* Subtitle */}
        <ScrollReveal variant="fade-up" delay={180} duration={720} immediate>
          <p className="text-base sm:text-lg text-neutral-200 max-w-2xl font-normal leading-relaxed drop-shadow-sm">
            {t.subtitleLine1}
            <span className="text-white font-medium block mt-1">
              {t.subtitleLine2}
            </span>
          </p>
        </ScrollReveal>

        {/* Action CTAs */}
        <ScrollReveal variant="fade-up" delay={260} duration={700} immediate>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              href={`/${lang}/book`}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-slate-950 hover:bg-slate-200 font-semibold text-sm transition-all shadow-xl hover:shadow-2xl hover:scale-[1.02] cursor-pointer"
            >
              <span>{t.ctaBook}</span>
              <ChevronRight className="w-4 h-4 text-blue-600" />
            </Link>
            <Link
              href={`/${lang}/industries`}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-neutral-900/80 hover:bg-neutral-800 text-white font-medium text-sm border border-white/15 backdrop-blur-md transition-all cursor-pointer"
            >
              <span>{t.ctaSecondary}</span>
            </Link>
          </div>
        </ScrollReveal>

        {/* Interactive AI Prompt Card */}
        <ScrollReveal variant="scale-up" delay={340} duration={800} immediate className="w-full pt-4">
          <HomeHeroPrompt lang={lang} />
        </ScrollReveal>
      </div>
    </section>
  );
}
