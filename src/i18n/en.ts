import type { Dictionary } from './types';

export const en: Dictionary = {
  meta: {
    title: 'PRISM4 | Collaborative Digital Product Capstone',
    description:
      'PRISM4 is a four-person frontend capstone building a shared design system and modern bilingual web experiences.',
  },
  a11y: {
    skipToContent: 'Skip to content',
    mainNav: 'Main',
    mobileNav: 'Mobile bottom navigation',
    footerNav: 'Footer',
    menu: 'Menu',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    switchLanguage: 'Switch language to Persian',
    switchToLight: 'Switch to light theme',
    switchToDark: 'Switch to dark theme',
    socialLinks: 'Social links',
    focusAreas: 'Focus areas',
    technologies: 'Technologies',
    storyVideo: 'PRISM4 story video',
    closeVideo: 'Close video',
  },
  nav: {
    home: 'Home',
    team: 'Team',
    projects: 'Projects',
    insights: 'Insights',
    about: 'About',
    join: 'Demo Form',
  },
  carousel: {
    previous: 'Previous item',
    next: 'Next item',
    goTo: 'Go to item {n}',
    status: '{current} of {total}',
    hint: 'Swipe or use arrow keys to browse',
  },
  hero: {
    badge: 'Welcome to PRISM4',
    headlineLead: 'We are a team of',
    headlinePhrases: [
      {
        line1: 'Creative Minds.',
        line2: 'Building What’s Next.',
      },
      {
        line1: 'Digital Innovators.',
        line2: 'Crafting Faster Products.',
      },
      {
        line1: 'Future Builders.',
        line2: 'Turning Ideas Into Reality.',
      },
      {
        line1: 'Design Engineers.',
        line2: 'Shaping Modern Interfaces.',
      },
      {
        line1: 'Experience Makers.',
        line2: 'Driven by Craft & Clarity.',
      },
      {
        line1: 'Problem Solvers.',
        line2: 'Shipping Accessible Web.',
      },
    ],
    titleLead: 'We build digital experiences',
    titleConnector: 'that ',
    titleHighlight: 'move forward.',
    description:
      'Four capstone contributors uniting shared design tokens, strict TypeScript engineering, and responsive bilingual interfaces.',
    ctaPrimary: 'Explore Projects',
    ctaSecondary: 'Watch Our Story',
    ctaTalk: 'Try Contact Demo',
    visualLabels: {
      studio: 'PRISM4 Capstone',
      vision: 'Four Members. One System.',
      craft: 'Shared Craft & Code',
    },
    stats: {
      members: 'Team members',
      packages: 'Core packages',
      languages: 'RTL & LTR locales',
    },
    slider: {
      label: 'Meet the PRISM4 team',
      stageHint: 'Use the left and right arrow keys to change slide.',
      previous: 'Previous slide',
      next: 'Next slide',
      pause: 'Pause autoplay',
      play: 'Start autoplay',
      choose: 'Choose a slide',
      show: 'Show {name}, {role}',
      slideLabel: 'Show slide {current} of {total}: {name}',
      announce: 'Slide {current} of {total}: {name}, {role}',
    },
  },
  about: {
    lines: ['Four minds.', 'One vision.', 'Shared engineering.'],
    intro:
      'PRISM4 is a four-person frontend bootcamp capstone organized around clear package ownership across Home, Team, Projects, and Blog on top of a shared design system.',
    principles: [
      {
        title: 'Design',
        description:
          'Clear, distinctive interfaces built on shared semantic tokens and direction-agnostic logical layouts.',
      },
      {
        title: 'Engineering',
        description:
          'Strict TypeScript, clean feature-to-shared boundaries, and typed shared content selectors.',
      },
      {
        title: 'Experience',
        description:
          'Keyboard accessibility, bilingual RTL/LTR support, and responsive layouts verified across viewports.',
      },
    ],
  },
  team: {
    title: 'The people behind PRISM4',
    description: 'Four members, four package scopes, one shared architecture.',
    viewAll: 'View all members',
    github: '{name} on GitHub',
    linkedin: '{name} on LinkedIn',
    profile: 'View {name}’s profile',
    detailNote:
      'Rendered from shared team data. Full member resume details are owned by Package B.',
  },
  projects: {
    title: 'Featured projects',
    description: 'Verified team projects appear here directly from the shared dataset.',
    viewAll: 'View all projects',
    explore: 'Explore project',
    emptyTitle: 'No projects published yet',
    emptyDescription:
      'Verified project entries will appear here once teammates add them to the shared projects dataset.',
  },
  insights: {
    title: 'Latest insights',
    description: 'Engineering notes and articles published by PRISM4 members.',
    viewAll: 'View all insights',
    minRead: '{n} min read',
    read: 'Read article',
    emptyTitle: 'No articles published yet',
    emptyDescription:
      'Verified member articles will appear here once added to the shared dataset and linked to team authors.',
  },
  contact: {
    eyebrow: 'Interactive Demo Form',
    titleLine1: 'Test the Contact Flow',
    titleLine2: 'Across Themes & Locales.',
    description:
      'Explore accessible validation, focus management, and bilingual status feedback in this interactive preview form.',
    supportingNote:
      'Delivery is not configured in this build — submitting validates your input without sending an email.',
    scopeTitle: 'PRISM4 Team Capstone',
    scopeDescription:
      'Four-package collaborative architecture covering Home, Team, Projects, and Blog.',
    cta: 'Focus Demo Form',
    form: {
      label: 'PRISM4 contact demo form',
      demoTitle: 'Interactive Demo Mode',
      demoNote:
        'This form is not connected to an email backend. Submitting runs validation and preserves your entered text.',
      name: 'Name',
      email: 'Email',
      message: 'Message',
      namePlaceholder: 'Your name',
      emailPlaceholder: 'you@example.com',
      messagePlaceholder: 'Enter a sample message (at least 10 characters)',
      submit: 'Validate in Demo Mode',
      sending: 'Checking…',
      demoResult:
        'Demo mode only: validation passed, but backend delivery is not configured so no message was sent. Your text has been preserved.',
      error: 'Could not complete the demo check. Please try again.',
      errors: {
        nameRequired: 'Enter your name.',
        emailRequired: 'Enter your email address.',
        emailInvalid: 'Enter a valid email address, like name@example.com.',
        messageShort: 'Write at least 10 characters so we can validate the message.',
      },
    },
  },
  footer: {
    tagline:
      'PRISM4 four-member capstone — shared design system, routing, and bilingual UI.',
    ctaTitle: 'Home integrated with the shared architecture',
    ctaDescription:
      'Explore the section scaffolds for Team, Projects, and Blog or test the bilingual contact demo.',
    ctaAction: 'Try contact demo',
    explore: 'Explore',
    sections: 'On this page',
    contactTitle: 'Demo Notice',
    backToTop: 'Back to top',
    rights: '© {year} PRISM4. Collaborative capstone.',
    credit: 'Built by the PRISM4 team.',
  },
  pages: {
    placeholder:
      'This page is owned by the “{section}” feature package and renders inside the shared PRISM4 layout and design system.',
    notFoundTitle: 'Page not found',
    notFoundDescription:
      'The requested route or record does not exist in shared data or has moved.',
    errorTitle: 'Something went wrong',
    errorDescription:
      'A page module could not be loaded right now. Try again or reload the page.',
    sectionError: 'This section could not be loaded.',
    retry: 'Try again',
    reload: 'Reload page',
    backHome: 'Back to Home',
  },
  content: {
    team: {
      'arman-gholamali': {
        name: 'Arman Gholamali',
        role: 'Member 1 · Package A (Home & Design System)',
        bio: 'Responsible for the Home experience, design tokens, shared layout architecture, and dual theme.',
      },
      'armin-panahi': {
        name: 'Armin Panahi',
        role: 'Team Lead · Package B (Team & Routing)',
        bio: 'Team lead responsible for the Team directory, shared resumes, React Router setup, and 404 handling.',
      },
      'sam-ghorbani': {
        name: 'Sam Ghorbani',
        role: 'Member 3 · Package C (Projects & Testing)',
        bio: 'Responsible for the Projects directory, URL-backed search/filters, and Vitest test infrastructure.',
      },
      'amirhossein-feizi': {
        name: 'Amirhossein Feizi',
        role: 'Member 4 · Package D (Blog & Deployment)',
        bio: 'Responsible for the Blog feature, Docker and CI workflows, deployment, and Lighthouse coordination.',
      },
    },
    projects: {},
    articles: {},
    slides: {
      'slide-arman': {
        caption:
          'Home experience, shared design tokens, and bilingual RTL/LTR layout craft.',
        focus: ['Home', 'Design System', 'Layout & Theme'],
      },
      'slide-armin': {
        caption:
          'Team leadership, React Router infrastructure, member records, and 404 handling.',
        focus: ['React Router', 'Team & Resumes', '404'],
      },
      'slide-sam': {
        caption:
          'Projects showcase, shareable URL filters, and automated testing with Vitest.',
        focus: ['Projects', 'URL Filters', 'Vitest'],
      },
      'slide-amirhossein': {
        caption: 'Blog architecture, reproducible Docker/CI pipelines, and deployment.',
        focus: ['Blog', 'Docker & CI', 'Deployment'],
      },
    },
  },
};
