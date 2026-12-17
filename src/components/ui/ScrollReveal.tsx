'use client';

import React, { useEffect, useRef, useState } from 'react';

export type RevealVariant =
  | 'fade-up'
  | 'blur-up'
  | 'scale-up'
  | 'slide-left'
  | 'slide-right'
  | 'fade';

interface ScrollRevealProps {
  children: React.ReactNode;
  variant?: RevealVariant;
  delay?: number;
  duration?: number;
  className?: string;
  /** Threshold fraction (0..1) before triggering */
  threshold?: number;
  /** Trigger immediately on mount (ideal for above-the-fold Hero elements) */
  immediate?: boolean;
}

const HIDDEN_TRANSFORM: Record<RevealVariant, string> = {
  'fade-up': 'opacity-0 translate-y-6',
  'blur-up': 'opacity-0 translate-y-5 scale-[0.985] blur-[5px]',
  'scale-up': 'opacity-0 translate-y-5 scale-[0.96]',
  'slide-left': 'opacity-0 translate-y-4 sm:translate-y-0 sm:-translate-x-4',
  'slide-right': 'opacity-0 translate-y-4 sm:translate-y-0 sm:translate-x-4',
  fade: 'opacity-0',
};

const VISIBLE_TRANSFORM = 'opacity-100 translate-y-0 translate-x-0 scale-100 blur-0';

/**
 * GPU-accelerated scroll reveal wrapper using IntersectionObserver with staggered timing
 * and automatic reduced-motion compliance.
 */
export default function ScrollReveal({
  children,
  variant = 'fade-up',
  delay = 0,
  duration = 680,
  className = '',
  threshold = 0.04,
  immediate = false,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setVisible(true);
      return;
    }

    if (immediate) {
      const raf = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(raf);
    }

    const node = ref.current;
    if (!node) return;

    // Reveal immediately if already inside or just below current viewport
    const rect = node.getBoundingClientRect();
    if (rect.top < window.innerHeight * 1.04) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight * 1.04) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      {
        threshold,
        rootMargin: '40px 0px 40px 0px',
      },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [immediate, threshold]);

  return (
    <div
      ref={ref}
      style={{
        transitionProperty: 'opacity, transform, filter',
        transitionDuration: `${duration}ms`,
        transitionDelay: `${delay}ms`,
        transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
      }}
      className={`will-change-[transform,opacity] motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:transform-none motion-reduce:blur-none ${
        visible ? VISIBLE_TRANSFORM : HIDDEN_TRANSFORM[variant]
      } ${className}`}
    >
      {children}
    </div>
  );
}
