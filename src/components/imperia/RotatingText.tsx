'use client';

import React, { useState, useEffect } from 'react';

interface RotatingTextProps {
  words: string[];
  intervalMs?: number;
  className?: string;
}

export default function RotatingText({
  words,
  intervalMs = 3200,
  className = '',
}: RotatingTextProps) {
  const [index, setIndex] = useState(0);
  const [fadeState, setFadeState] = useState<'visible' | 'fading-out' | 'fading-in'>('visible');

  useEffect(() => {
    if (!words || words.length === 0) return;

    const timer = setInterval(() => {
      setFadeState('fading-out');
      setTimeout(() => {
        setIndex((prev) => (prev + 1) % words.length);
        setFadeState('fading-in');
        setTimeout(() => {
          setFadeState('visible');
        }, 50);
      }, 250);
    }, intervalMs);

    return () => clearInterval(timer);
  }, [words, intervalMs]);

  const currentWord = words[index] || words[0] || '';

  const getAnimationClass = () => {
    if (fadeState === 'fading-out') {
      return 'opacity-0 -translate-y-2';
    }
    if (fadeState === 'fading-in') {
      return 'opacity-0 translate-y-2';
    }
    return 'opacity-100 translate-y-0';
  };

  return (
    <span
      className={`inline-block leading-[1.32] pb-2 pt-0.5 transition-all duration-300 ease-out font-semibold text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-blue-300 to-emerald-400 ${getAnimationClass()} ${className}`}
    >
      {currentWord}
    </span>
  );
}
