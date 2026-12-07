export type Locale = 'fa' | 'en';
export type Direction = 'rtl' | 'ltr';

export interface MemberText {
  name: string;
  role: string;
  bio: string;
}
export interface ProjectText {
  title: string;
  summary: string;
}
export interface ArticleText {
  title: string;
  excerpt: string;
  category: string;
}
export interface SlideText {
  caption: string;
  focus: string[];
}

export interface HeroSlogan {
  readonly line1: string;
  readonly line2: string;
}

export interface Dictionary {
  meta: { title: string; description: string };
  a11y: {
    skipToContent: string;
    mainNav: string;
    mobileNav: string;
    footerNav: string;
    menu: string;
    openMenu: string;
    closeMenu: string;
    switchLanguage: string;
    switchToLight: string;
    switchToDark: string;
    socialLinks: string;
    focusAreas: string;
    technologies: string;
    storyVideo: string;
    closeVideo: string;
  };
  nav: {
    home: string;
    team: string;
    projects: string;
    insights: string;
    about: string;
    join: string;
  };
  carousel: {
    previous: string;
    next: string;
    goTo: string;
    status: string;
    hint: string;
  };
  hero: {
    badge: string;
    headlineLead: string;
    headlinePhrases: readonly HeroSlogan[];
    titleLead: string;
    titleConnector: string;
    titleHighlight: string;
    description: string;
    ctaPrimary: string;
    ctaSecondary: string;
    ctaTalk: string;
    visualLabels: {
      studio: string;
      vision: string;
      craft: string;
    };
    stats: { members: string; packages: string; languages: string };
    slider: {
      label: string;
      stageHint: string;
      previous: string;
      next: string;
      pause: string;
      play: string;
      choose: string;
      show: string;
      slideLabel: string;
      announce: string;
    };
  };
  about: {
    lines: [string, string, string];
    intro: string;
    principles: [
      { title: string; description: string },
      { title: string; description: string },
      { title: string; description: string },
    ];
  };
  team: {
    title: string;
    description: string;
    viewAll: string;
    github: string;
    linkedin: string;
    profile: string;
    detailNote: string;
  };
  projects: {
    title: string;
    description: string;
    viewAll: string;
    explore: string;
    emptyTitle: string;
    emptyDescription: string;
  };
  insights: {
    title: string;
    description: string;
    viewAll: string;
    minRead: string;
    read: string;
    emptyTitle: string;
    emptyDescription: string;
  };
  contact: {
    eyebrow: string;
    titleLine1: string;
    titleLine2: string;
    description: string;
    supportingNote: string;
    scopeTitle: string;
    scopeDescription: string;
    cta: string;
    form: {
      label: string;
      demoTitle: string;
      demoNote: string;
      name: string;
      email: string;
      message: string;
      namePlaceholder: string;
      emailPlaceholder: string;
      messagePlaceholder: string;
      submit: string;
      sending: string;
      demoResult: string;
      error: string;
      errors: {
        nameRequired: string;
        emailRequired: string;
        emailInvalid: string;
        messageShort: string;
      };
    };
  };
  footer: {
    tagline: string;
    ctaTitle: string;
    ctaDescription: string;
    ctaAction: string;
    explore: string;
    sections: string;
    contactTitle: string;
    backToTop: string;
    rights: string;
    credit: string;
  };
  pages: {
    placeholder: string;
    notFoundTitle: string;
    notFoundDescription: string;
    errorTitle: string;
    errorDescription: string;
    sectionError: string;
    retry: string;
    reload: string;
    backHome: string;
  };
  content: {
    team: Record<string, MemberText>;
    projects: Record<string, ProjectText>;
    articles: Record<string, ArticleText>;
    slides: Record<string, SlideText>;
  };
}
