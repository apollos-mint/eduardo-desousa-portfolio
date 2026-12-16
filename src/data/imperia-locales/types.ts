export type SupportedImperiaLang = 'es' | 'en' | 'de' | 'fr' | 'nl' | 'pt';

export interface ImperiaDictionary {
  meta: {
    siteTitle: string;
    siteDescription: string;
  };
  header: {
    brandSub: string;
    services: string;
    industries: string;
    resources: string;
    about: string;
    pricing: string;
    copilot: string;
    bookCta: string;
    openMenuAria: string;
    mobileSpecialized: string;
    mobilePrincipal: string;
    mobileCopilotFull: string;
    pillars: {
      sourcingTitle: string;
      sourcingDesc: string;
      qualityTitle: string;
      qualityDesc: string;
      systemsTitle: string;
      systemsDesc: string;
    };
    industriesMenu: {
      sectorsTitle: string;
      pillarsTitle: string;
      digitalizationTitle: string;
      viewAllSectors: string;
      sectors: string[];
    };
  };
  hero: {
    eyebrow: string;
    headlinePrefix: string;
    rotatingPhrases: string[];
    subtitleLine1: string;
    subtitleLine2: string;
    ctaBook: string;
    ctaSecondary: string;
    pauseVideoAria: string;
    playVideoAria: string;
    switchSceneAria: string;
    clipLabels: string[];
  };
  prompt: {
    triageTitle: string;
    techLabel: string;
    placeholder: string;
    examplesLabel: string;
    analyzeBtn: string;
    analyzingBtn: string;
    newQueryBtn: string;
    phase1Title: string;
    phase2Title: string;
    phase3Title: string;
    projectionLabel: string;
    bookReviewBtn: string;
    fullCopilotBtn: string;
    presets: {
      label: string;
      query: string;
      result: {
        category: string;
        headline: string;
        phase1: string;
        phase2: string;
        phase3: string;
        roiEstimate: string;
        recommendedEngagement: string;
      };
    }[];
  };
  trust: {
    title: string;
    subtitle: string;
    row1Label: string;
    row2Label: string;
    row1: { name: string; category: string }[];
    row2: { name: string; category: string }[];
  };
  planning: {
    kicker: string;
    title: string;
    subtitle: string;
    liveTelemetry: string;
    viewFullDetail: string;
    verifiedFooter: string;
    requestAudit: string;
    pillars: {
      id: string;
      name: string;
      subtitle: string;
      badge: string;
      link: string;
      features: { title: string; description: string }[];
    }[];
    tab0: {
      m1Label: string; m1Sub: string;
      m2Label: string; m2Sub: string;
      m3Label: string; m3Sub: string;
      m4Label: string; m4Sub: string;
      chartTitle: string; chartSavings: string;
      brokerLabel: string; directLabel: string; directPriceSub: string;
    };
    tab1: {
      m1Label: string; m1Sub: string;
      m2Label: string; m2Sub: string;
      m3Label: string; m3Sub: string;
      m4Label: string; m4Sub: string;
      chartTitle: string; chartStatus: string;
      steps: { code: string; name: string; status: string }[];
    };
    tab2: {
      m1Label: string; m1Sub: string;
      m2Label: string; m2Sub: string;
      m3Label: string; m3Sub: string;
      m4Label: string; m4Sub: string;
      chartTitle: string; chartStatus: string;
      rows: { text: string; badge: string }[];
    };
  };
  bento: {
    kicker: string;
    title: string;
    subtitle: string;
    card1Badge: string;
    card1Title: string;
    card1Desc: string;
    card1Tag1: string;
    card1Tag2: string;
    card1Cta: string;
    card2Badge: string;
    card2Title: string;
    card2Desc: string;
    card2Footer: string;
    card3Badge: string;
    card3Title: string;
    card3Desc: string;
    card3Footer: string;
    card4Badge: string;
    card4Title: string;
    card4Desc: string;
    card4Tag1: string;
    card4Tag2: string;
    card4Cta: string;
  };
  cases: {
    kicker: string;
    title: string;
    subtitle: string;
    verifiedLabel: string;
    viewTrackCta: string;
    items: {
      title: string;
      location: string;
      role: string;
      metrics: { label: string; value: string }[];
      description: string;
    }[];
  };
  footer: {
    description: string;
    directBadge: string;
    solutionsHeading: string;
    credentialsHeading: string;
    contactHeading: string;
    contactCopy: string;
    bookBtn: string;
    copyright: string;
    credentials: string[];
    links: {
      sourcing: string;
      quality: string;
      systems: string;
      industries: string;
      resources: string;
      copilot: string;
      about: string;
      pricing: string;
      legal: string;
    };
  };
  about: {
    homeLabel: string;
    breadcrumb: string;
    badge: string;
    headline: string;
    lead: string;
    ctaBook: string;
    ctaPrincipal: string;
    dockBadgeRole: string;
    originTitle: string;
    originP1: string;
    originP2: string;
    originP3: string;
    valuesTitle: string;
    values: { title: string; desc: string }[];
    timelineTitle: string;
    timelineVerified: string;
    milestones: { period: string; role: string; loc: string; detail: string }[];
    credentialsTitle: string;
    credentialsText: string;
  };
  industries: {
    homeLabel: string;
    breadcrumb: string;
    badge: string;
    title: string;
    subtitle: string;
    copilotCta: string;
    tabs: { key: 'all' | 'semiconductor' | 'automotive' | 'distribution' | 'manufacturing'; label: string }[];
    challengesHeading: string;
    interventionsHeading: string;
    viewPillarBtn: string;
    bookBtn: string;
    items: {
      id: string;
      key: 'semiconductor' | 'automotive' | 'distribution' | 'manufacturing';
      kicker: string;
      title: string;
      ecosystem: string;
      image: string;
      challenges: string[];
      interventions: string[];
      kpis: { label: string; value: string }[];
      serviceHref: string;
    }[];
  };
  resources: {
    homeLabel: string;
    breadcrumb: string;
    badge: string;
    title: string;
    subtitle: string;
    tabs: { key: 'all' | 'calculators' | 'guides' | 'templates'; label: string }[];
    toolsKicker: string;
    toolsTitle: string;
    toolsCopilotBtn: string;
    bomCalc: {
      title: string;
      subtitle: string;
      spendLabel: string;
      markupLabel: string;
      savingsLabel: string;
      depositLabel: string;
      releaseLabel: string;
    };
    fclCalc: {
      title: string;
      subtitle: string;
      palletsLabel: string;
      unitsUnit: string;
      heightLabel: string;
      volumePrefix: string;
      capacitySuffix: string;
      fillSuffix: string;
      goodMsg: string;
      lowMsg: string;
    };
    guidesKicker: string;
    guidesTitle: string;
    readGuideBtn: string;
    applyProtocolBtn: string;
    guides: {
      id: string;
      tag: string;
      title: string;
      summary: string;
      readTime: string;
      highlights: string[];
    }[];
    checklistTitle: string;
    verifiedSuffix: string;
    checklistItems: { id: string; text: string; checked: boolean }[];
    dossiersBadge: string;
    dossiersTitle: string;
    dossiersDesc: string;
    dossierLinks: { label: string; href: string }[];
    requestCustomBtn: string;
  };
  subpages: {
    homeLabel: string;
    servicesLabel: string;
    bookCallBtn: string;
    principal: {
      breadcrumb: string;
      badge: string;
      availBadge: string;
      bio: string;
      pillarsTitle: string;
      pillars: { badge: string; title: string; desc: string }[];
      credsTitle: string;
      creds: string[];
      directMsgBtn: string;
    };
    pricing: {
      breadcrumb: string;
      badge: string;
      title: string;
      subtitle: string;
      guaranteeBadge: string;
      guaranteeTitle: string;
      guaranteeDesc: string;
      tiers: {
        name: string;
        price: string;
        frequency: string;
        badge: string;
        highlight: boolean;
        description: string;
        deliverables: string[];
        cta: string;
      }[];
    };
    copilot: {
      breadcrumb: string;
      badge: string;
      title: string;
      subtitle: string;
      backHome: string;
    };
    book: {
      breadcrumb: string;
      badge: string;
      title: string;
      subtitle: string;
      slotHeading: string;
      privacyTitle: string;
      privacyDesc: string;
      formTitle: string;
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      bottleneckLabel: string;
      bottleneckPlaceholder: string;
      submitBtn: string;
      slots: string[];
      successTitle: string;
      successBodyPrefix: string;
      successBodyMid: string;
      successSlotLabel: string;
      backHomeBtn: string;
    };
    servicePages: {
      sourcing: {
        badge: string;
        title: string;
        subtitle: string;
        cards: { label: string; title: string; desc: string }[];
        proofBadge: string;
        proofTitle: string;
        proofDesc: string;
        proofTags: string[];
        ctaTitle: string;
        ctaDesc: string;
        ctaBtn: string;
      };
      quality: {
        badge: string;
        title: string;
        subtitle: string;
        cards: { label: string; title: string; desc: string }[];
        proofBadge: string;
        proofTitle: string;
        proofDesc: string;
        proofTags: string[];
        ctaTitle: string;
        ctaDesc: string;
        ctaBtn: string;
      };
      systems: {
        badge: string;
        title: string;
        subtitle: string;
        cards: { label: string; title: string; desc: string }[];
        proofBadge: string;
        proofTitle: string;
        proofDesc: string;
        proofTags: string[];
        ctaTitle: string;
        ctaDesc: string;
        ctaBtn: string;
      };
    };
  };
}
