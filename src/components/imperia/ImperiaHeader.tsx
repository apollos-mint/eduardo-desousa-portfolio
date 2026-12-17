'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import DeSousaOpsLogo from '@/components/ui/DeSousaOpsLogo';
import {
  ChevronDown,
  Globe,
  Menu,
  X,
  ShieldCheck,
  Cpu,
  Calendar,
  Sparkles,
  Factory,
  BookOpen,
  Building2,
  Utensils,
  FlaskConical,
  Bot,
  Car,
  Ship,
  ArrowRight,
} from 'lucide-react';
import { getImperiaCopy } from '@/data/imperia-locales';

interface ImperiaHeaderProps {
  currentLang?: string;
}

const LANGUAGES = [
  { code: 'en', label: 'English (US)' },
  { code: 'es', label: 'Español (ES)' },
  { code: 'de', label: 'Deutsch (DE)' },
  { code: 'fr', label: 'Français (FR)' },
  { code: 'nl', label: 'Nederlands (NL)' },
  { code: 'pt', label: 'Português (PT)' },
];

export default function ImperiaHeader({ currentLang = 'es' }: ImperiaHeaderProps) {
  const t = getImperiaCopy(currentLang).header;
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [industriesOpen, setIndustriesOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const pathname = usePathname() || `/${currentLang}`;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const switchLangHref = (targetLang: string) => {
    const replaced = pathname.replace(/^\/(en|es|de|fr|nl|pt)(?=\/|$)/, `/${targetLang}`);
    return replaced === pathname && !pathname.startsWith(`/${targetLang}`)
      ? `/${targetLang}`
      : replaced;
  };

  const navActive = (segment: string) =>
    pathname.includes(`/${segment}`)
      ? 'text-sky-300 bg-white/10'
      : 'text-slate-200 hover:text-white hover:bg-white/5';

  return (
    <header
      onMouseLeave={() => {
        setServicesOpen(false);
        setIndustriesOpen(false);
      }}
      className={`fixed top-0 left-0 right-0 z-50 bg-[#030407] border-b border-white/10 transition-all duration-300 ${
        isScrolled ? 'shadow-2xl py-2.5' : 'py-3.5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          {/* Mobile Menu Button (Left on Mobile/Tablet) */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2.5 rounded-xl bg-slate-900 text-slate-200 hover:text-white border border-white/15 cursor-pointer shrink-0 active:scale-95 transition-transform"
            aria-label={t.openMenuAria}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          {/* Official Option 03 + 07 De Sousa Ops Brand Lockup (Right on Mobile, Left on Desktop) */}
          <Link href={`/${currentLang}`} className="group shrink-0">
            <DeSousaOpsLogo variant="dark" subtitle={t.brandSub} />
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1">
            {/* Services Dropdown Trigger */}
            <div
              className="relative"
              onMouseEnter={() => {
                setServicesOpen(true);
                setIndustriesOpen(false);
              }}
            >
              <button
                type="button"
                onClick={() => {
                  setServicesOpen(!servicesOpen);
                  setIndustriesOpen(false);
                }}
                className="flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs xl:text-sm font-medium text-slate-200 hover:text-white hover:bg-white/5 transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>{t.services}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    servicesOpen ? 'rotate-180 text-sky-400' : ''
                  }`}
                />
              </button>
            </div>

            {/* Industries Dropdown Trigger */}
            <div
              className="relative"
              onMouseEnter={() => {
                setIndustriesOpen(true);
                setServicesOpen(false);
              }}
            >
              <Link
                href={`/${currentLang}/industries`}
                onClick={() => setIndustriesOpen(false)}
                className={`flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs xl:text-sm font-medium transition-colors whitespace-nowrap ${navActive(
                  'industries',
                )}`}
              >
                <span>{t.industries}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    industriesOpen ? 'rotate-180 text-sky-400' : ''
                  }`}
                />
              </Link>
            </div>

            <Link
              href={`/${currentLang}/resources`}
              className={`px-2.5 py-1.5 rounded-full text-xs xl:text-sm font-medium transition-colors whitespace-nowrap ${navActive(
                'resources',
              )}`}
            >
              {t.resources}
            </Link>

            <Link
              href={`/${currentLang}/about`}
              className={`px-2.5 py-1.5 rounded-full text-xs xl:text-sm font-medium transition-colors whitespace-nowrap ${navActive(
                'about',
              )}`}
            >
              {t.about}
            </Link>

            <Link
              href={`/${currentLang}/pricing`}
              className={`px-2.5 py-1.5 rounded-full text-xs xl:text-sm font-medium transition-colors whitespace-nowrap ${navActive(
                'pricing',
              )}`}
            >
              {t.pricing}
            </Link>

            {/* AI Copilot Tool */}
            <Link
              href={`/${currentLang}/copilot`}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs xl:text-sm font-medium text-sky-300 hover:text-sky-200 hover:bg-sky-500/10 border border-sky-500/25 transition-colors whitespace-nowrap ml-1"
            >
              <Sparkles className="w-3.5 h-3.5 text-sky-400" />
              <span>{t.copilot}</span>
            </Link>
          </nav>

          {/* Right Header Actions */}
          <div className="hidden lg:flex items-center gap-2 shrink-0">
            {/* Language Switcher Pill */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setLangOpen(!langOpen)}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-slate-900/80 hover:bg-slate-800 text-xs font-mono uppercase text-slate-300 hover:text-white border border-white/10 transition-colors cursor-pointer"
              >
                <Globe className="w-3.5 h-3.5" />
                <span>{currentLang}</span>
                <ChevronDown className="w-3 h-3 text-slate-400" />
              </button>

              {langOpen && (
                <div
                  className="absolute right-0 mt-2 w-40 rounded-xl bg-slate-950/95 backdrop-blur-2xl border border-white/10 p-1.5 shadow-2xl space-y-0.5 z-50 animate-in fade-in zoom-in-95"
                  onMouseLeave={() => setLangOpen(false)}
                >
                  {LANGUAGES.map((lang) => (
                    <Link
                      key={lang.code}
                      href={switchLangHref(lang.code)}
                      onClick={() => setLangOpen(false)}
                      className={`block px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                        currentLang === lang.code
                          ? 'bg-sky-500/20 text-sky-300'
                          : 'text-slate-300 hover:bg-slate-900 hover:text-white'
                      }`}
                    >
                      {lang.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Direct Booking CTA Button */}
            <Link
              href={`/${currentLang}/book`}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white text-slate-950 hover:bg-slate-200 font-semibold text-xs tracking-tight transition-all shadow-md cursor-pointer whitespace-nowrap"
            >
              <Calendar className="w-3.5 h-3.5 text-blue-600" />
              <span>{t.bookCta}</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Full-Width Semi-Transparent Mega Menu: Services (directly below solid header) */}
      {servicesOpen && (
        <div className="hidden lg:block absolute left-0 right-0 top-full w-full bg-[#030407]/75 backdrop-blur-2xl border-b border-white/15 shadow-2xl animate-in fade-in slide-in-from-top-1 duration-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="grid grid-cols-3 gap-4">
              <Link
                href={`/${currentLang}/services/direct-factory-sourcing`}
                onClick={() => setServicesOpen(false)}
                className="flex items-start gap-3.5 p-4 rounded-2xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/10 transition-colors group"
              >
                <div className="p-2.5 rounded-xl bg-sky-500/15 text-sky-400 group-hover:bg-sky-500/25 transition-colors shrink-0">
                  <Globe className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-white group-hover:text-sky-300">
                    {t.pillars.sourcingTitle}
                  </div>
                  <div className="text-xs text-slate-300/85 leading-relaxed mt-1">
                    {t.pillars.sourcingDesc}
                  </div>
                </div>
              </Link>

              <Link
                href={`/${currentLang}/services/operations-systems-cmms`}
                onClick={() => setServicesOpen(false)}
                className="flex items-start gap-3.5 p-4 rounded-2xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/10 transition-colors group"
              >
                <div className="p-2.5 rounded-xl bg-blue-500/15 text-blue-400 group-hover:bg-blue-500/25 transition-colors shrink-0">
                  <Cpu className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-white group-hover:text-blue-300">
                    {t.pillars.systemsTitle}
                  </div>
                  <div className="text-xs text-slate-300/85 leading-relaxed mt-1">
                    {t.pillars.systemsDesc}
                  </div>
                </div>
              </Link>

              <Link
                href={`/${currentLang}/services/operational-quality`}
                onClick={() => setServicesOpen(false)}
                className="flex items-start gap-3.5 p-4 rounded-2xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/10 transition-colors group"
              >
                <div className="p-2.5 rounded-xl bg-emerald-500/15 text-emerald-400 group-hover:bg-emerald-500/25 transition-colors shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-white group-hover:text-emerald-300">
                    {t.pillars.qualityTitle}
                  </div>
                  <div className="text-xs text-slate-300/85 leading-relaxed mt-1">
                    {t.pillars.qualityDesc}
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Full-Width Semi-Transparent Mega Menu: Industries (9 Sectors + Core Pillars) */}
      {industriesOpen && (
        <div className="hidden lg:block absolute left-0 right-0 top-full w-full bg-[#030407]/75 backdrop-blur-2xl border-b border-white/15 shadow-2xl animate-in fade-in slide-in-from-top-1 duration-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="grid grid-cols-12 gap-6">
              {/* Left: 9 Localized Industrial Verticals */}
              <div className="col-span-7 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono uppercase tracking-widest text-slate-400">
                    {t.industriesMenu.sectorsTitle}
                  </span>
                  <Link
                    href={`/${currentLang}/industries`}
                    onClick={() => setIndustriesOpen(false)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-sky-400 hover:text-sky-300 transition-colors"
                  >
                    <span>{t.industriesMenu.viewAllSectors}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

                <div className="grid grid-cols-3 gap-2.5">
                  {t.industriesMenu.sectors.map((sectorLabel, idx) => {
                    const sectorIcons = [
                      Building2,
                      Utensils,
                      Factory,
                      Cpu,
                      FlaskConical,
                      Bot,
                      Car,
                      Ship,
                      Sparkles,
                    ];
                    const SectorIcon = sectorIcons[idx] || Factory;
                    return (
                      <Link
                        key={sectorLabel}
                        href={`/${currentLang}/industries`}
                        onClick={() => setIndustriesOpen(false)}
                        className="flex items-center gap-2.5 p-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/10 transition-colors group"
                      >
                        <div className="p-1.5 rounded-lg bg-sky-500/15 text-sky-400 group-hover:text-sky-300 shrink-0">
                          <SectorIcon className="w-4 h-4" />
                        </div>
                        <span className="text-xs font-medium text-slate-100 group-hover:text-white leading-tight">
                          {sectorLabel}
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </div>

              {/* Right: Core Pillars & Digitalization / Automation */}
              <div className="col-span-5 border-l border-white/10 pl-6 space-y-3">
                <span className="block text-[11px] font-mono uppercase tracking-widest text-slate-400">
                  {t.industriesMenu.pillarsTitle}
                </span>

                <div className="space-y-2">
                  <Link
                    href={`/${currentLang}/services/direct-factory-sourcing`}
                    onClick={() => setIndustriesOpen(false)}
                    className="flex items-center gap-3 p-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/10 transition-colors group"
                  >
                    <Globe className="w-4 h-4 text-sky-400 shrink-0" />
                    <span className="text-xs font-semibold text-white group-hover:text-sky-300">
                      {t.pillars.sourcingTitle}
                    </span>
                  </Link>

                  <Link
                    href={`/${currentLang}/services/operations-systems-cmms`}
                    onClick={() => setIndustriesOpen(false)}
                    className="flex items-center gap-3 p-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/10 transition-colors group"
                  >
                    <Cpu className="w-4 h-4 text-blue-400 shrink-0" />
                    <span className="text-xs font-semibold text-white group-hover:text-blue-300">
                      {t.industriesMenu.digitalizationTitle}
                    </span>
                  </Link>

                  <Link
                    href={`/${currentLang}/services/operational-quality`}
                    onClick={() => setIndustriesOpen(false)}
                    className="flex items-center gap-3 p-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/10 transition-colors group"
                  >
                    <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span className="text-xs font-semibold text-white group-hover:text-emerald-300">
                      {t.pillars.qualityTitle}
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute inset-x-0 top-full z-50 bg-[#030407]/95 backdrop-blur-2xl border-b border-white/15 p-5 space-y-4 shadow-2xl animate-in slide-in-from-top-2 duration-200 max-h-[82vh] overflow-y-auto">
          <div className="space-y-1">
            <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400 px-3">
              {t.mobileSpecialized}
            </span>
            <Link
              href={`/${currentLang}/services/direct-factory-sourcing`}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-medium text-slate-200 hover:bg-slate-900"
            >
              {t.pillars.sourcingTitle}
            </Link>
            <Link
              href={`/${currentLang}/services/operations-systems-cmms`}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-medium text-slate-200 hover:bg-slate-900"
            >
              {t.pillars.systemsTitle}
            </Link>
            <Link
              href={`/${currentLang}/services/operational-quality`}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-medium text-slate-200 hover:bg-slate-900"
            >
              {t.pillars.qualityTitle}
            </Link>
          </div>

          <div className="border-t border-white/10 pt-3 space-y-1">
            <Link
              href={`/${currentLang}/industries`}
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-slate-200 hover:bg-slate-900"
            >
              <Factory className="w-4 h-4 text-sky-400" />
              <span>{t.industries}</span>
            </Link>
            <Link
              href={`/${currentLang}/resources`}
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-slate-200 hover:bg-slate-900"
            >
              <BookOpen className="w-4 h-4 text-emerald-400" />
              <span>{t.resources}</span>
            </Link>
            <Link
              href={`/${currentLang}/about`}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-medium text-slate-200 hover:bg-slate-900"
            >
              {t.about}
            </Link>
            <Link
              href={`/${currentLang}/principal`}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-medium text-slate-200 hover:bg-slate-900"
            >
              {t.mobilePrincipal}
            </Link>
            <Link
              href={`/${currentLang}/pricing`}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-medium text-slate-200 hover:bg-slate-900"
            >
              {t.pricing}
            </Link>
            <Link
              href={`/${currentLang}/copilot`}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-medium text-sky-300 hover:bg-sky-500/10"
            >
              {t.mobileCopilotFull}
            </Link>
          </div>

          <div className="border-t border-white/10 pt-3.5 flex flex-col gap-3">
            <div className="flex items-center justify-between gap-1.5 flex-wrap">
              {LANGUAGES.map((l) => (
                <Link
                  key={l.code}
                  href={switchLangHref(l.code)}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex-1 text-center px-2 py-1.5 rounded-lg text-xs font-mono uppercase transition-colors ${
                    currentLang === l.code ? 'bg-sky-500 text-white font-semibold' : 'bg-slate-900 text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  {l.code}
                </Link>
              ))}
            </div>

            <Link
              href={`/${currentLang}/book`}
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center px-4 py-2.5 rounded-full bg-white text-slate-950 font-bold text-xs whitespace-nowrap shadow-md"
            >
              {t.bookCta}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
