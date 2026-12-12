(() => {
  'use strict';

  // =========================================================================
  // 1. DANH SÁCH THÔNG TIN CÁ NHÂN, TIỂU SỬ, MẠNG XÃ HỘI & HÌNH ẢNH
  // =========================================================================
  const DEFAULT_PROFILE = {
    firstName: 'Long',
    lastName: 'Nhat',
    fullName: 'Long Nhat',
    monogram: 'LN',
    statusBadge: 'Grade 12 · Builder & Maker · 2026',
    location: 'Dong Nai City, Vietnam',
    educationLine: 'Grade 12 · THPT Thong Nhat B',
    focusLine: 'Full-Stack Web, ESP32 IoT & Linux',
    currentlyRole: 'Student Developer & Maker',
    currentlyOrg: 'Dong Nai City · Web & IoT',
    latestProjectSlug: 'lyra-music',
    studioPortrait: 'assets/images/hero-portrait.jpg',
    auraPortrait: 'assets/images/hero-portrait1.jpg',
    aboutParagraphs: [
      "I'm Long Nhat, a Grade 12 student and builder based in Dong Nai City, Vietnam. I spend my time shipping full-stack React & TypeScript web apps, wiring ESP32-S3 IoT prototypes, and writing Python Telegram bots.",
      'I daily-drive CachyOS Linux with Hyprland and Niri—combining lightweight Wayland ricing, embedded hardware engineering, and clean web interfaces into practical projects.',
    ],
    aboutGrid: [
      { label: 'Focus', value: 'Full-Stack Web, IoT & Python Bots' },
      { label: 'Based in', value: 'Dong Nai City, Vietnam' },
      { label: 'Daily OS', value: 'CachyOS Linux · Hyprland & Niri' },
      { label: 'School', value: 'THPT Thong Nhat B · Grade 12' },
    ],
    contactHeadlineTop: 'Contact',
    contactHeadlineBottom: 'Me.',
    contactSubline: 'Open to tech collaborations, KHKT projects, and cool software/IoT ideas.',
    footerCredit: 'Built with HTML, CSS & JS in Dong Nai City',
    contacts: [
      {
        id: 'email',
        label: 'Email',
        value: 'lylongnhat422009@gmail.com',
        copyValue: 'lylongnhat422009@gmail.com',
        href: 'mailto:lylongnhat422009@gmail.com',
      },
      {
        id: 'github',
        label: 'GitHub',
        value: 'github.com/LongNhat0402',
        href: 'https://github.com/LongNhat0402',
      },
      {
        id: 'tele',
        label: 'Telegram',
        value: 't.me/lonq_nht',
        href: 'https://t.me/lonq_nht',
      },
      {
        id: 'facebook',
        label: 'Facebook',
        value: 'facebook.com/lonq.nht',
        href: 'https://www.facebook.com/lonq.nht',
      },
      {
        id: 'zalo',
        label: 'Zalo',
        value: 'zalo.me/0376911866',
        href: 'https://zalo.me/0376911866',
      },
    ],
  };

  // =========================================================================
  // 2. THÀNH TÍCH & DỰ ÁN NGHIÊN CỨU KHKT (ACHIEVEMENTS)
  // =========================================================================
  const ACHIEVEMENTS = [
    {
      id: 'khkt-2026',
      badge: 'KHKT 2026',
      kicker: 'Science & Engineering Competition',
      titleTop: 'Smart Pillbox',
      titleAccent: 'Hộp Thuốc Thông Minh',
      description:
        'Designed and engineered an automated smart medication dispenser for the KHKT academic competition. Powered by an ESP32-S3 N16R8 with 4G SIM voice reminders, DTMF confirmation, dual-servo dispensing, MAX30102 vitals monitoring, a Firebase web dashboard, and AI prescription scanning.',
      event: 'KHKT · THPT Thong Nhat B',
      date: '2026',
      role: 'Hardware & Full-Stack Dev',
      tags: ['ESP32-S3', 'IoT + 4G', 'Firebase', 'AI Scan'],
      storySlug: 'hop-thuoc-thong-minh',
      startupSlug: 'lyra-music',
      slides: [
        {
          id: 'slide-1',
          caption: 'Hộp Thuốc Thông Minh — ESP32-S3 N16R8 & A7680C 4G IoT Architecture',
          alt: 'Smart Pillbox ESP32-S3 IoT hardware architecture overview',
          posterKind: 'ach-pillbox',
        },
        {
          id: 'slide-2',
          caption: 'Automated 4G voice reminder calls with DTMF keypad confirmation',
          alt: 'A7680C 4G SIM module automated voice and DTMF flow',
          posterKind: 'ach-4g',
        },
        {
          id: 'slide-3',
          caption: 'HopThuocTuDong Firebase dashboard & AI prescription scanner',
          alt: 'Firebase web management dashboard and AI prescription scanning',
          posterKind: 'ach-dashboard',
        },
      ],
    },
  ];

  // =========================================================================
  // 3. KỸ NĂNG CHUYÊN MÔN (SKILLS)
  // =========================================================================
  const SKILL_GROUPS = [
    {
      id: 'web',
      kicker: 'Web & Cloud',
      title: 'Full-stack web',
      description:
        'Building fast, responsive web apps and PWAs with modern TypeScript, React, and Firebase hosting.',
      items: [
        { name: 'TypeScript', iconKey: 'ts' },
        { name: 'React', iconKey: 'react' },
        { name: 'Vite', iconKey: 'vite' },
        { name: 'Node.js', iconKey: 'nodejs' },
        { name: 'JavaScript', iconKey: 'js' },
        { name: 'Firebase', iconKey: 'firebase' },
        { name: 'Cloud Run', iconKey: 'cloud' },
        { name: 'PWA & UI', iconKey: 'tailwind' },
      ],
    },
    {
      id: 'iot',
      kicker: 'Hardware',
      title: 'Embedded & IoT',
      description:
        'Prototyping real-world connected devices from microcontrollers and 4G modules to sensors and servos.',
      items: [
        { name: 'ESP32-S3', iconKey: 'arduino' },
        { name: 'C / C++', iconKey: 'cpp' },
        { name: 'PlatformIO', iconKey: 'platformio' },
        { name: '4G SIM A7680C', iconKey: 'sim' },
        { name: 'DS3231 RTC', iconKey: 'clock' },
        { name: 'MAX30102', iconKey: 'sensor' },
        { name: 'ST7735 TFT', iconKey: 'display' },
        { name: 'Servo & UPS', iconKey: 'power' },
      ],
    },
    {
      id: 'linux',
      kicker: 'Systems & AI',
      title: 'Linux, bots & AI',
      description:
        'Daily-driving Arch-based Linux desktops, building async Telegram bots, and orchestrating AI workflows.',
      items: [
        { name: 'CachyOS / Arch', iconKey: 'linux' },
        { name: 'Hyprland & Niri', iconKey: 'wayland' },
        { name: 'Python', iconKey: 'python' },
        { name: 'aiogram Bots', iconKey: 'bot' },
        { name: 'Fish & systemd', iconKey: 'terminal' },
        { name: 'Docker', iconKey: 'docker' },
        { name: 'AI & LLMs', iconKey: 'llm' },
        { name: 'Git & GitHub', iconKey: 'github' },
      ],
    },
  ];

  // =========================================================================
  // 4. DANH SÁCH DỰ ÁN (PROJECTS)
  // =========================================================================
  const PROJECTS = [
    {
      slug: 'lyra-music',
      title: 'LYRA Music Player',
      category: 'Web & PWA · 2026',
      filterGroup: 'web',
      year: '2026',
      summary:
        'A hybrid web and PWA music player unifying SoundCloud streams, direct MP3 playback, custom visual themes, and synced lyrics.',
      posterKind: 'image',
      image: 'assets/images/project-lyra.webp',
      alt: 'LYRA hybrid web and PWA music player interface',
      liveUrl: 'https://lyra-studio-0402.ai.studio/#/',
      role: 'Creator & Full-Stack Dev',
      team: 'Solo',
      stack: ['TypeScript', 'React', 'Vite', 'Firebase Hosting', 'LRCLIB API', 'Cloud Run'],
      overview:
        'LYRA is a personal hybrid web and PWA music player deployed on Firebase Hosting. It brings SoundCloud tracks, direct MP3 remix streams, and synchronized lyrics together inside a customizable, theme-aware interface.',
      problem:
        'Jumping between SoundCloud, local MP3 remixes, and lyric sites breaks the listening flow—especially when curating custom playlists with synced lyrics.',
      solution:
        'Built a unified React + Vite PWA with localStorage persistence on Firebase Spark Plan, integrating synced lyric providers (LRCLIB, Unison API, Better Lyrics API) and exploring Cloud Run backend services.',
      highlights: [
        'Unified playback for SoundCloud streams and direct MP3 audio tracks',
        'Real-time synchronized lyrics integration with LRCLIB and lyric APIs',
        'Installable PWA with custom visual themes and lightweight localStorage state',
      ],
      metrics: [
        { label: 'Platform', value: 'Web + PWA' },
        { label: 'Hosting', value: 'Firebase' },
        { label: 'Stack', value: 'React + TS' },
      ],
      marqueeItems: [
        'LYRA MUSIC PLAYER',
        'SOUNDCLOUD & MP3',
        'SYNCED LYRICS',
        'TYPESCRIPT · REACT · VITE',
        'FIREBASE HOSTING',
      ],
    },
    {
      slug: 'hop-thuoc-thong-minh',
      title: 'Hộp Thuốc Thông Minh',
      category: 'ESP32-S3 IoT · 2026',
      filterGroup: 'hardware',
      year: '2026',
      summary:
        'An automated smart pillbox built around ESP32-S3, A7680C 4G voice/DTMF reminders, MAX30102 sensor, dual servos, Firebase dashboard, and AI prescription scanning.',
      posterKind: 'pillbox',
      alt: 'Hộp Thuốc Thông Minh ESP32-S3 smart pillbox blueprint',
      role: 'Hardware & Software Engineer',
      team: 'KHKT Project',
      stack: ['ESP32-S3 N16R8', 'C++ / PlatformIO', 'A7680C 4G', 'DS3231', 'MAX30102', 'Firebase'],
      overview:
        'Hộp Thuốc Thông Minh (HopThuocTuDong) is a student KHKT engineering project designed to help elderly patients take medication on time with reliable hardware automation and remote caregiver monitoring.',
      problem:
        'Missed or double-dosed medications are common among elderly patients, and Wi-Fi-only reminders fail when internet connectivity drops or patients ignore phone notifications.',
      solution:
        'Combined an ESP32-S3 N16R8 with a DS3231 real-time clock, dual servo dispensing, ST7735 TFT display, 5V 3A UPS backup, and an A7680C 4G SIM module that places automated voice reminder calls with DTMF confirmation.',
      highlights: [
        'Automated 4G voice reminder calls with DTMF keypress confirmation via A7680C',
        'Dual servo dispensing, ST7735 TFT display, MAX30102 pulse oximeter & 5V 3A UPS',
        'Firebase Hosting web dashboard with AI-assisted prescription scanning',
      ],
      metrics: [
        { label: 'MCU', value: 'ESP32-S3' },
        { label: 'Cellular', value: '4G A7680C' },
        { label: 'Backup', value: '5V 3A UPS' },
      ],
      marqueeItems: [
        'ESP32-S3 N16R8',
        'A7680C 4G VOICE & DTMF',
        'MAX30102 & DS3231',
        'DUAL SERVO DISPENSER',
        'AI PRESCRIPTION SCAN',
      ],
    },
    {
      slug: 'phoneintel-bot',
      title: '@PhoneIntelxBot',
      category: 'Python Bot · 2026',
      filterGroup: 'data',
      year: '2026',
      summary:
        'An asynchronous Python Telegram bot built with aiogram for phone number validation, carrier lookup, and structured OSINT reporting.',
      posterKind: 'image',
      image: 'assets/images/project-phoneintelxbot.webp',
      alt: 'PhoneIntelxBot Python aiogram Telegram bot poster',
      role: 'Bot Developer',
      team: 'Solo',
      stack: ['Python', 'aiogram', 'AsyncIO', 'Telegram Bot API', 'OSINT'],
      overview:
        '@PhoneIntelxBot automates phone number parsing, format validation, and structured intelligence reporting directly inside Telegram with fast async command handling.',
      problem:
        'Checking phone number metadata and formatting across multiple lookup tools manually is repetitive and slow on mobile.',
      solution:
        'Engineered an aiogram-powered Telegram bot that validates numbers, aggregates available metadata, and returns clean, readable reports in seconds.',
      highlights: [
        'Fully asynchronous Python architecture powered by aiogram',
        'Instant phone number normalization, validation, and structured output',
        'Clean inline Telegram UX designed for quick mobile queries',
      ],
      metrics: [
        { label: 'Framework', value: 'aiogram' },
        { label: 'Language', value: 'Python' },
        { label: 'Platform', value: 'Telegram' },
      ],
      marqueeItems: [
        'PYTHON AIOGRAM',
        'ASYNC TELEGRAM BOT',
        'PHONE VALIDATION',
        'OSINT REPORTING',
      ],
    },
    {
      slug: 'cachyos-rice',
      title: 'CachyOS Wayland Rice',
      category: 'Linux System · 2026',
      filterGroup: 'data',
      year: '2026',
      summary:
        'A lightweight Arch-based desktop setup running CachyOS with Hyprland, Niri, Fish shell, foot terminal, and systemd-managed mpvpaper video wallpapers.',
      posterKind: 'cachyos',
      alt: 'CachyOS Hyprland and Niri Wayland desktop configuration',
      role: 'Linux Tinkerer',
      team: 'Solo',
      stack: ['CachyOS', 'Hyprland', 'Niri', 'Fish Shell', 'mpvpaper', 'systemd'],
      overview:
        'Tuned for smooth performance on an Intel Core i5-6200U with integrated graphics, this CachyOS setup pairs Hyprland and Niri with fast terminal tooling and clean modular wallpaper management.',
      problem:
        'Heavy desktop environments and hardcoded compositor wallpaper configs add clutter and make switching individual live video wallpapers cumbersome.',
      solution:
        'Decoupled mpvpaper live wallpapers (kuroha_1080.mp4, japanese_aesthetic.mp4) from hyprland.conf using systemd user services and Fish shell aliases for instant manual switching.',
      highlights: [
        'Dual Wayland workflow with Hyprland and Niri (cachyos-niri-noctalia)',
        'Systemd user services & Fish aliases for one-command mpvpaper wallpaper swaps',
        'Lightweight daily setup with foot terminal, Dolphin, Fcitx5 Vietnamese input & RustDesk',
      ],
      metrics: [
        { label: 'Distro', value: 'CachyOS' },
        { label: 'Compositors', value: 'Hypr / Niri' },
        { label: 'Shell', value: 'Fish + foot' },
      ],
      marqueeItems: [
        'CACHYOS ARCH LINUX',
        'HYPRLAND & NIRI',
        'MPVPAPER SYSTEMD',
        'FISH SHELL & FOOT',
      ],
    },
    {
      slug: 'nguoi-gieo-nang',
      title: 'NGƯỜI GIEO NẮNG',
      category: 'AI Cinema · 2026',
      filterGroup: 'web',
      year: '2026',
      summary:
        'A cinematic documentary-style tribute film honoring teachers at Trường THPT Thống Nhất B, crafted with structured AI video generation prompts.',
      posterKind: 'cinema',
      alt: 'NGƯỜI GIEO NẮNG cinematic tribute film poster',
      role: 'Director & Prompt Engineer',
      team: 'THPT Thong Nhat B',
      stack: ['AI Video Gen', 'Prompt Direction', 'Storyboarding', 'Documentary Edit'],
      overview:
        'Produced in November 2026, NGƯỜI GIEO NẮNG is a short documentary-style tribute celebrating the dedication of teachers at Trường THPT Thống Nhất B through warm, nostalgic cinematography.',
      problem:
        'Achieving consistent lighting, emotional pacing, and authentic Vietnamese high-school atmosphere across AI-generated scenes requires tight visual direction.',
      solution:
        'Authored detailed shot-by-shot camera, lighting, and motion prompts to maintain narrative cohesion from opening classroom light to closing tribute frames.',
      highlights: [
        'Consistent documentary color grading and camera direction across scenes',
        'Dedicated tribute for Vietnamese Teachers’ Day at THPT Thống Nhất B',
        'Blends storytelling craft with modern generative video workflows',
      ],
      metrics: [
        { label: 'Genre', value: 'Tribute Film' },
        { label: 'Release', value: 'Nov 2026' },
        { label: 'School', value: 'THPT TN B' },
      ],
      marqueeItems: [
        'NGƯỜI GIEO NẮNG',
        'THPT THỐNG NHẤT B',
        'CINEMATIC TRIBUTE',
        'AI VIDEO DIRECTION',
      ],
    },
  ];

  // =========================================================================
  // 5. SẢN PHẨM CHỦ LỰC & PHÒNG LAB (FEATURED BUILDS & LAB)
  // =========================================================================
  const SAAS_VENTURES = [
    {
      id: 'lyra',
      status: 'Live on Firebase',
      domain: 'lyra-music-0402.web.app',
      kicker: 'Web App · PWA · Audio',
      title: 'LYRA Music',
      tagline: 'Hybrid streaming & synced lyrics player',
      description:
        'A sleek TypeScript + React music player built for personal playlists, remix tracks, and SoundCloud streams—with real-time synced lyrics, custom themes, and zero bloat.',
      bullets: [
        'Plays SoundCloud streams & direct MP3 audio seamlessly',
        'Synced lyrics powered by LRCLIB, Unison & Better Lyrics APIs',
        'Exploring Cloud Run container backend & YouTube Music APIs',
      ],
      tags: ['React', 'TypeScript', 'Vite', 'Firebase'],
      detailSlug: 'lyra-music',
      detailLabel: 'Case study',
      visitUrl: 'https://lyra-music-0402.web.app',
      posterKind: 'image',
      image: 'assets/images/project-lyra.webp',
      alt: 'LYRA Music web player preview',
      accentColor: 'teal',
    },
    {
      id: 'hopthuoc',
      status: 'KHKT Prototype',
      domain: 'Firebase Hosting · ESP32-S3',
      kicker: 'IoT · Embedded · AI',
      title: 'HopThuocTuDong',
      tagline: 'Smart pillbox with 4G voice & AI scan',
      description:
        'End-to-end hardware and cloud system pairing an ESP32-S3 N16R8 smart dispenser with a Firebase management dashboard, automated A7680C 4G voice reminders, and AI prescription scanning.',
      bullets: [
        'Automated 4G voice calls & DTMF confirmation via A7680C module',
        'Dual servo dispensing, DS3231 RTC, ST7735 TFT & MAX30102 sensor',
        '5V 3A UPS power backup & Firebase web dashboard',
      ],
      tags: ['ESP32-S3', 'PlatformIO', 'Firebase', '4G SIM'],
      detailSlug: 'hop-thuoc-thong-minh',
      detailLabel: 'Architecture',
      visitUrl: 'https://github.com/LongNhat0402',
      posterKind: 'pillbox',
      alt: 'HopThuocTuDong smart pillbox system overview',
      accentColor: 'blue',
    },
  ];

  const RETAIL_VENTURE = {
    kicker: 'Tinkering · Linux & Media',
    title: 'Desktop & Cinema Lab',
    description:
      'Outside web apps and microcontrollers—ricing CachyOS with Hyprland & Niri, scripting mpvpaper wallpapers via systemd, and directing AI documentary tributes.',
    tags: ['CachyOS Linux', 'Hyprland & Niri', 'mpvpaper', 'AI Cinema'],
    links: [
      { label: 'GitHub', url: 'https://github.com/LongNhat0402' },
      { label: 'Telegram', url: 'https://t.me/lonq_nht' },
    ],
    posters: [
      {
        id: 'poster-1',
        title: 'CachyOS + Hyprland & Niri — Wayland Setup',
        subtitle: 'Linux Rice · Arch-Based',
        posterKind: 'lab-1',
      },
      {
        id: 'poster-2',
        title: 'mpvpaper Live Wallpapers — systemd & Fish',
        subtitle: 'kuroha_1080.mp4 · japanese_aesthetic.mp4',
        posterKind: 'lab-2',
      },
      {
        id: 'poster-3',
        title: 'NGƯỜI GIEO NẮNG — Tribute Film',
        subtitle: 'THPT Thống Nhất B · Nov 2026',
        posterKind: 'lab-3',
      },
      {
        id: 'poster-4',
        title: 'Lightweight Dev Stack — i5-6200U',
        subtitle: 'Cursor · Claude Code · VS Code · PlatformIO',
        posterKind: 'lab-4',
      },
    ],
  };

  const NAV_SECTIONS = [
    { id: 'about', label: 'About' },
    { id: 'achievements', label: 'KHKT' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'business', label: 'Lab' },
  ];

  const PROJECT_FILTER_TABS = [
    { id: 'all', label: 'All works' },
    { id: 'web', label: 'Web & Media' },
    { id: 'data', label: 'Bots & Linux' },
    { id: 'hardware', label: 'IoT & Hardware' },
  ];

  const FILTER_COUNTS = (() => {
    const counts = { all: PROJECTS.length, web: 0, data: 0, hardware: 0 };
    for (let i = 0; i < PROJECTS.length; i++) {
      const group = PROJECTS[i].filterGroup;
      if (counts[group] !== undefined) counts[group]++;
    }
    return counts;
  })();

  const TOTAL_SKILL_COUNT = SKILL_GROUPS.reduce((sum, g) => sum + g.items.length, 0);

  // =========================================================================
  // 6. ICON MAPS & PURE UTILITIES
  // =========================================================================
  const SKILL_ICON_MAP = {
    python: {
      color: 'var(--accent-teal)',
      svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3c-2.5 0-4 1-4 3v2h5v1H7c-2 0-3.5 1.5-3.5 4s1.5 4 3.5 4h2v-2.5c0-1.5 1.2-2.5 2.5-2.5h4c1.5 0 2.5-1 2.5-2.5V6c0-2-1.5-3-4-3Z"/><path d="M12 21c2.5 0 4-1 4-3v-2h-5v-1h6c2 0 3.5-1.5 3.5-4"/></svg>',
    },
    ts: {
      color: '#2563eb',
      svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M7.5 11h5M10 11v6.5M14.5 16.5c.6.6 1.5.9 2.3.5.7-.3 1-1.2.4-1.8-.6-.6-2.4-.8-2.4-2.1 0-.9.8-1.6 1.8-1.6.7 0 1.3.3 1.7.7"/></svg>',
    },
    js: {
      color: 'var(--glyph-amber)',
      svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M11 10.5v5c0 1.1-.7 1.8-1.8 1.8-.8 0-1.3-.3-1.7-.8"/><path d="M14.5 16.5c.6.6 1.5.9 2.3.5.7-.3 1-1.2.4-1.8-.6-.6-2.4-.8-2.4-2.1 0-.9.8-1.6 1.8-1.6.7 0 1.3.3 1.7.7"/></svg>',
    },
    react: {
      color: '#0891b2',
      svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"><circle cx="12" cy="12" r="2" fill="currentColor" stroke="none"/><ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(30 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(-30 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(90 12 12)"/></svg>',
    },
    vite: {
      color: '#a855f7',
      svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><polygon points="13 3 4 14 11 14 10 21 20 10 13 10"/></svg>',
    },
    nodejs: {
      color: '#16a34a',
      svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><polygon points="12 3 20 7.5 20 16.5 12 21 4 16.5 4 7.5"/><path d="M9.5 14.5v-5l5 5v-5"/></svg>',
    },
    tailwind: {
      color: '#06b6d4',
      svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 10.5c1.2-2.8 3.2-3.8 5.8-2.8 1.6.6 2.5 2.4 4.2 2.8 1.6.4 3-.4 4-2"/><path d="M4.5 16c1.2-2.8 3.2-3.8 5.8-2.8 1.6.6 2.5 2.4 4.2 2.8 1.6.4 3-.4 4-2"/></svg>',
    },
    cpp: {
      color: 'var(--accent-blue)',
      svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="8 8 4 12 8 16"/><polyline points="16 8 20 12 16 16"/><line x1="13.5" y1="7" x2="10.5" y2="17"/></svg>',
    },
    llm: {
      color: 'var(--accent-teal)',
      svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9Z"/><path d="M18.5 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8Z"/></svg>',
    },
    firebase: {
      color: '#d97706',
      svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M6 17L8.5 5l4 6.5L16.5 7 18 17l-6 3.5Z"/></svg>',
    },
    cloud: {
      color: '#38bdf8',
      svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>',
    },
    docker: {
      color: '#0284c7',
      svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><rect x="4" y="10" width="4" height="3.5"/><rect x="9" y="10" width="4" height="3.5"/><rect x="14" y="10" width="4" height="3.5"/><rect x="9" y="6" width="4" height="3.5"/><path d="M3 14.5c0 3 2.8 5 7.5 5h2c4.5 0 7.5-2 8.5-5H3Z"/></svg>',
    },
    github: {
      color: 'var(--glyph-mono)',
      svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="7" cy="6" r="2.2"/><circle cx="17" cy="8" r="2.2"/><circle cx="7" cy="18" r="2.2"/><path d="M7 8.5v7M17 10.5c0 3-3 4-10 4"/></svg>',
    },
    arduino: {
      color: 'var(--accent-teal)',
      svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 12h6M12 9v6M3 10h3M3 14h3M18 10h3M18 14h3"/></svg>',
    },
    platformio: {
      color: '#ea580c',
      svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="2.5"/><path d="M12 4v2M12 18v2M4 12h2M18 12h2"/></svg>',
    },
    sim: {
      color: '#10b981',
      svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h9l4 4v14H6z"/><rect x="9" y="11" width="6" height="6" rx="1"/></svg>',
    },
    clock: {
      color: '#38bdf8',
      svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    },
    sensor: {
      color: '#e11d48',
      svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h4l2.5-6 4 12 2.5-6H21"/></svg>',
    },
    display: {
      color: '#6366f1',
      svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4"/></svg>',
    },
    power: {
      color: '#eab308',
      svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="7" width="16" height="10" rx="2"/><path d="M21 10v4M11 10l-2 2h4l-2 2"/></svg>',
    },
    linux: {
      color: '#14b8a6',
      svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 3 20 19 4 19"/><path d="M9.5 14h5"/></svg>',
    },
    wayland: {
      color: '#06b6d4',
      svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="8" height="16" rx="1.5"/><rect x="13" y="4" width="8" height="7" rx="1.5"/><rect x="13" y="13" width="8" height="7" rx="1.5"/></svg>',
    },
    bot: {
      color: '#3b82f6',
      svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="8" width="16" height="11" rx="3"/><path d="M12 4v4M9 13h.01M15 13h.01"/></svg>',
    },
    terminal: {
      color: 'var(--glyph-mono)',
      svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="5 8 10 12 5 16"/><line x1="12" y1="16" x2="19" y2="16"/></svg>',
    },
  };

  const ICONS = {
    sparkles:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:12px;height:12px;flex-shrink:0" aria-hidden="true"><path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8Z"/></svg>',
    arrowUpRight:
      '<svg class="arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:14px;height:14px;flex-shrink:0" aria-hidden="true"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>',
    arrowUp:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:13px;height:13px;flex-shrink:0" aria-hidden="true"><path d="m5 12 7-7 7 7"/><path d="M12 19V5"/></svg>',
    arrowLeft:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:15px;height:15px;flex-shrink:0" aria-hidden="true"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>',
    arrowRight:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:15px;height:15px;flex-shrink:0" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>',
    chevronLeft:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:16px;height:16px" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>',
    chevronRight:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:16px;height:16px" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:16px;height:16px" aria-hidden="true"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>',
    close:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:16px;height:16px" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>',
    mapPin:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/></svg>',
    gradCap:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/></svg>',
    code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m18 16 4-4-4-4"/><path d="m6 8-4 4 4 4"/><path d="m14.5 4-5 16"/></svg>',
    award:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:14px;height:14px" aria-hidden="true"><path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"/><circle cx="12" cy="8" r="6"/></svg>',
    check:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',
    checkCircle:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:16px;height:16px;color:var(--accent-teal);flex-shrink:0;margin-top:3px" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>',
    copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:13px;height:13px;flex-shrink:0" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>',
    zoom: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:12px;height:12px;flex-shrink:0" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/><path d="M11 8v6"/><path d="M8 11h6"/></svg>',
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>',
  };

  const ESC_MAP = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  };

  function esc(value) {
    return String(value ?? '').replace(/[&<>"']/g, (ch) => ESC_MAP[ch]);
  }

  function safeUrl(raw) {
    const trimmed = String(raw || '').trim();
    if (!trimmed) return '#contact';
    const lower = trimmed.toLowerCase();
    if (lower.startsWith('javascript:') || lower.startsWith('data:')) {
      return '#contact';
    }
    if (
      lower.startsWith('http://') ||
      lower.startsWith('https://') ||
      lower.startsWith('mailto:')
    ) {
      return trimmed;
    }
    return 'https://' + trimmed;
  }

  const BRACKET_CORNERS_HTML =
    '<span class="bracket-corner bracket-tl" aria-hidden="true"></span>' +
    '<span class="bracket-corner bracket-tr" aria-hidden="true"></span>' +
    '<span class="bracket-corner bracket-bl" aria-hidden="true"></span>' +
    '<span class="bracket-corner bracket-br" aria-hidden="true"></span>';

  const CARD_BEAM_HTML = '<span class="card-beam" aria-hidden="true"></span>';

  function bracketCorners(withBeam = false) {
    return withBeam ? CARD_BEAM_HTML + BRACKET_CORNERS_HTML : BRACKET_CORNERS_HTML;
  }

  // =========================================================================
  // 7. ADAPTIVE PERFORMANCE ENGINE & CAPABILITY SIGNALS
  // =========================================================================
  const reducedMotionMql =
    typeof window.matchMedia === 'function'
      ? window.matchMedia('(prefers-reduced-motion: reduce)')
      : null;
  const finePointerMql =
    typeof window.matchMedia === 'function'
      ? window.matchMedia('(hover: hover) and (pointer: fine)')
      : null;

  function isReducedMotion() {
    return Boolean(reducedMotionMql && reducedMotionMql.matches);
  }

  function hasFinePointer() {
    return Boolean(finePointerMql && finePointerMql.matches);
  }

  function detectInitialPerfTier() {
    const pre = document.documentElement.getAttribute('data-perf') || window.__LN_INITIAL_PERF__;
    if (isReducedMotion()) return 'low';
    if (pre === 'low' || pre === 'balanced' || pre === 'high') return pre;
    try {
      const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
      if (conn && (conn.saveData || /^(slow-2g|2g)$/.test(conn.effectiveType || ''))) {
        return 'low';
      }
      const cores = Number(navigator.hardwareConcurrency) || 0;
      const mem = Number(navigator.deviceMemory) || 0;
      if (cores === 1 || (cores === 2 && mem > 0 && mem <= 2)) return 'low';
      if ((cores > 0 && cores <= 4) || (mem > 0 && mem <= 4)) return 'balanced';
    } catch {}
    return 'high';
  }

  const perfEngine = {
    tier: detectInitialPerfTier(),
    probeRan: false,
  };

  function setPerfTier(nextTier) {
    if (nextTier !== 'high' && nextTier !== 'balanced' && nextTier !== 'low') return;
    if (perfEngine.tier === nextTier && document.documentElement.getAttribute('data-perf') === nextTier) {
      return;
    }
    perfEngine.tier = nextTier;
    document.documentElement.setAttribute('data-perf', nextTier);
    if (nextTier === 'low') {
      stopAchAutoplay();
      stopHeroParallaxLoop();
    } else {
      syncAchAutoplayLoop();
    }
  }

  // True consecutive rAF frame probe (runs once briefly after load, never misinterprets slow user scrolling)
  function runStartupFrameProbe() {
    if (perfEngine.probeRan || perfEngine.tier !== 'high' || document.hidden || isReducedMotion()) {
      return;
    }
    perfEngine.probeRan = true;
    const samples = [];
    let prevTs = 0;
    const step = (ts) => {
      if (document.hidden || perfEngine.tier !== 'high') return;
      if (prevTs > 0) {
        const dt = ts - prevTs;
        if (dt > 0 && dt < 200) samples.push(dt);
      }
      prevTs = ts;
      if (samples.length < 24) {
        requestAnimationFrame(step);
      } else {
        samples.sort((a, b) => a - b);
        const median = samples[Math.floor(samples.length / 2)];
        if (median > 38) {
          setPerfTier('balanced');
        }
      }
    };
    requestAnimationFrame(step);
  }

  if (reducedMotionMql) {
    const onMotionPrefChange = () => {
      if (reducedMotionMql.matches) {
        setPerfTier('low');
      } else {
        setPerfTier(window.__LN_INITIAL_PERF__ === 'low' ? 'balanced' : window.__LN_INITIAL_PERF__ || 'high');
      }
    };
    if (typeof reducedMotionMql.addEventListener === 'function') {
      reducedMotionMql.addEventListener('change', onMotionPrefChange);
    } else if (typeof reducedMotionMql.addListener === 'function') {
      reducedMotionMql.addListener(onMotionPrefChange);
    }
  }

  // =========================================================================
  // 8. MEMOIZED SVG GENERATORS & POSTER RENDERER
  // =========================================================================
  const topoSvgCache = new Map();

  function generateTopoContours(cx, cy, rings = 6, baseRadius = 58, step = 52, seedOffset = 0) {
    const paths = [];
    const pointsCount = 32;
    for (let rIdx = 0; rIdx < rings; rIdx++) {
      const r0 = baseRadius + rIdx * step;
      const pts = new Array(pointsCount);
      for (let i = 0; i < pointsCount; i++) {
        const theta = (i / pointsCount) * Math.PI * 2;
        const h1 = Math.sin(theta * 2 + rIdx * 0.45 + seedOffset) * (14 + rIdx * 4.5);
        const h2 = Math.cos(theta * 3 - rIdx * 0.3 + seedOffset * 0.7) * (9 + rIdx * 2.5);
        const h3 = Math.sin(theta * 5 + rIdx * 0.2) * 3.5;
        const radius = r0 + h1 + h2 + h3;
        const x = (cx + Math.cos(theta) * radius * 1.18).toFixed(1);
        const y = (cy + Math.sin(theta) * radius * 0.88).toFixed(1);
        pts[i] = `${i === 0 ? 'M' : 'L'}${x} ${y}`;
      }
      paths.push(pts.join(' ') + ' Z');
    }
    return paths;
  }

  function renderTopoSvg(dark = false, seed = 0) {
    if (perfEngine.tier === 'low') return '';
    const cacheKey = `${dark ? 'd' : 'l'}:${seed}`;
    const cached = topoSvgCache.get(cacheKey);
    if (cached) return cached;

    const stroke = dark ? 'rgba(238, 243, 244, 0.068)' : 'var(--topo-stroke)';
    const ringCount = perfEngine.tier === 'balanced' ? 5 : 6;
    const allPaths = [
      ...generateTopoContours(240, 260, ringCount, 56, 52, seed),
      ...generateTopoContours(1180, 190, ringCount, 46, 50, seed + 1.8),
      ...generateTopoContours(760, 620, 4, 66, 54, seed + 3.1),
    ];
    const html = `
      <div class="topo-layer" aria-hidden="true">
        <svg viewBox="0 0 1440 760" preserveAspectRatio="xMidYMid slice" class="topo-svg" fill="none">
          ${allPaths
            .map(
              (d) =>
                `<path d="${d}" stroke="${stroke}" stroke-width="1" vector-effect="non-scaling-stroke" />`,
            )
            .join('')}
        </svg>
      </div>
    `;
    topoSvgCache.set(cacheKey, html);
    return html;
  }

  const HERO_SPARKLINE = (() => {
    const values = [18, 22, 34, 41, 37, 45, 39, 48];
    const width = 180;
    const height = 32;
    const min = Math.min(...values);
    const max = Math.max(...values);
    const span = max - min || 1;
    const padY = 5;
    const coords = values.map((val, idx) => {
      const x = (idx / (values.length - 1)) * width;
      const norm = (val - min) / span;
      const y = height - padY - norm * (height - padY * 2);
      return [Number(x.toFixed(1)), Number(y.toFixed(1))];
    });
    let d = `M${coords[0][0]} ${coords[0][1]}`;
    for (let i = 1; i < coords.length; i++) {
      const [x0, y0] = coords[i - 1];
      const [x1, y1] = coords[i];
      const mx = Number(((x0 + x1) / 2).toFixed(1));
      d += ` Q${mx} ${y0} ${mx} ${Number(((y0 + y1) / 2).toFixed(1))} T${x1} ${y1}`;
    }
    const last = coords[coords.length - 1];
    const area = `${d} L${last[0]} ${height} L${coords[0][0]} ${height} Z`;
    return { line: d, area, endX: last[0], endY: last[1] };
  })();

  function renderPosterHtml(kind, image, alt, title) {
    if (kind === 'image' && image) {
      return `
        <img src="${esc(image)}" alt="${esc(alt)}" loading="lazy" decoding="async" class="poster-cover" data-poster-img />
        <div class="poster-fallback-box font-display">
          <span class="poster-fallback-title">${esc(title)}</span>
        </div>`;
    }

    switch (kind) {
      case 'lyra':
        return `
          <div class="poster-card poster-lyra">
            <div class="poster-head">
              <span class="poster-accent-gold">LYRA · HYBRID PWA</span>
              <span class="poster-badge">SYNCED LYRICS</span>
            </div>
            <div class="poster-split">
              <div>
                <div class="font-display poster-title">LYRA<br/>Music Player</div>
                <p class="poster-copy">SoundCloud streams, direct MP3 remixes &amp; live LRCLIB lyrics.</p>
              </div>
              <div class="poster-mini-player">
                <div class="poster-accent-gold" style="font-weight:700;">NOW PLAYING</div>
                <div style="margin-top:4px;color:#fff;font-size:10px;">nu-hong-mong-manh.mp3</div>
                <div class="poster-progress"><div class="poster-progress-bar"></div></div>
                <div class="poster-accent-cyan" style="margin-top:8px;">♪ Synced lyrics ready</div>
              </div>
            </div>
            <div class="poster-foot">
              <span>React · TypeScript · Vite</span><span>lyra-music-0402.web.app</span>
            </div>
          </div>`;
      case 'pillbox':
      case 'ach-pillbox':
        return `
          <div class="poster-card poster-pillbox">
            <div class="poster-head">
              <span>ESP32-S3 N16R8 · KHKT</span><span class="poster-accent-gold">4G A7680C</span>
            </div>
            <div class="poster-pillbox-row">
              <div>
                <div class="font-display poster-title">Hộp Thuốc<br/>Thông Minh</div>
                <p class="poster-copy poster-accent-cyan">DS3231 RTC · ST7735 TFT · MAX30102 · Dual Servo · 5V 3A UPS</p>
              </div>
              <svg viewBox="0 0 100 100" class="poster-pillbox-svg" fill="none" aria-hidden="true">
                <rect x="16" y="18" width="68" height="64" rx="8" stroke="#22d3ee" stroke-width="2.2" />
                <line x1="50" y1="18" x2="50" y2="82" stroke="#22d3ee" stroke-width="1.5" stroke-dasharray="4 3" />
                <circle cx="33" cy="50" r="9" stroke="#ffd43b" stroke-width="2" />
                <circle cx="67" cy="50" r="9" stroke="#34d399" stroke-width="2" />
                <path d="M28 12h44" stroke="#ffd43b" stroke-width="2.5" stroke-linecap="round" />
              </svg>
            </div>
            <div class="poster-foot poster-accent-cyan">
              <span>VOICE REMINDER + DTMF</span><span>FIREBASE + AI SCAN</span>
            </div>
          </div>`;
      case 'ach-4g':
        return `
          <div class="poster-card poster-4g">
            <div class="poster-head">
              <span class="poster-accent-gold">A7680C 4G Cellular Module</span>
            </div>
            <div>
              <div class="font-display poster-title">Automated Voice<br/>&amp; DTMF Confirm</div>
              <p class="poster-copy">Places real cellular reminder calls when it is time for medication and logs patient keypress confirmation.</p>
            </div>
            <div class="poster-metrics-3">
              <div><div class="poster-accent-gold" style="font-weight:700;">DS3231</div><div style="opacity:0.8;">Precision RTC</div></div>
              <div><div class="poster-accent-gold" style="font-weight:700;">Dual Servo</div><div style="opacity:0.8;">Auto Dispense</div></div>
              <div><div class="poster-accent-gold" style="font-weight:700;">5V 3A UPS</div><div style="opacity:0.8;">Power Backup</div></div>
            </div>
          </div>`;
      case 'ach-dashboard':
        return `
          <div class="poster-card poster-dashboard">
            <div class="poster-head">
              <span class="poster-accent-cyan">HopThuocTuDong Cloud</span><span class="poster-accent-gold">Firebase Hosting</span>
            </div>
            <div class="poster-stat-grid">
              <div class="poster-stat-box">
                <div class="poster-stat-label">MAX30102 VITALS</div>
                <div class="font-display poster-stat-val poster-accent-emerald">98% SpO2</div>
              </div>
              <div class="poster-stat-box">
                <div class="poster-stat-label">AI PRESCRIPTION</div>
                <div class="font-display poster-stat-val poster-accent-gold">Auto Parse</div>
              </div>
            </div>
            <div class="poster-copy">Real-time dose schedule sync between caregivers and ESP32-S3 hardware.</div>
          </div>`;
      case 'phoneintel':
        return `
          <div class="poster-card poster-phoneintel">
            <div class="poster-head poster-head-lined">
              <span>@PhoneIntelxBot — aiogram</span><span class="poster-accent-gold">PYTHON</span>
            </div>
            <div class="poster-terminal">
              <div style="color:#fff;">/lookup +84 9xx xxx xxx</div>
              <div>[OK] Format valid · E.164 normalized</div>
              <div>[OK] Region: Vietnam · Carrier parsed</div>
              <div class="poster-accent-gold">&gt; OSINT report dispatched in 0.24s</div>
            </div>
            <div class="poster-foot poster-accent-emerald">
              <span>ASYNC TELEGRAM BOT</span><span>PHONE INTELLIGENCE</span>
            </div>
          </div>`;
      case 'cachyos':
        return `
          <div class="poster-card poster-cachyos">
            <div class="poster-head">
              <span class="poster-accent-mint">CACHYOS · ARCH LINUX</span><span class="poster-accent-gold">WAYLAND</span>
            </div>
            <div>
              <div class="font-display poster-title">Hyprland &amp; Niri<br/>Desktop Rice</div>
              <div class="poster-terminal" style="margin-top:8px;color:#cbd5e1;">
                <div>$ wall-kuroha &nbsp;# mpvpaper systemd</div>
                <div>$ shell: fish · term: foot · fm: dolphin</div>
              </div>
            </div>
            <div class="poster-foot poster-accent-mint">
              <span>INTEL I5-6200U</span><span>FCITX5 · RUSTDESK</span>
            </div>
          </div>`;
      case 'cinema':
        return `
          <div class="poster-card poster-cinema">
            <div class="poster-head">
              <span class="poster-accent-amber">TRIBUTE DOCUMENTARY</span><span>NOV 2026</span>
            </div>
            <div>
              <div class="font-display poster-title">NGƯỜI GIEO NẮNG</div>
              <p class="poster-copy">Honoring teachers at Trường THPT Thống Nhất B through cinematic AI storytelling.</p>
            </div>
            <div class="poster-foot poster-accent-amber">
              <span>AI VIDEO DIRECTION</span><span>THPT THỐNG NHẤT B</span>
            </div>
          </div>`;
      case 'lab-1':
        return `
          <div class="poster-card poster-lab-1">
            <div>
              <div class="poster-lab-kicker poster-accent-mint">WAYLAND COMPOSITORS</div>
              <div class="font-display poster-lab-title">HYPRLAND / NIRI</div>
            </div>
            <div class="poster-code-box">OS: CachyOS<br/>WM: Hyprland<br/>Alt: Niri</div>
            <div class="poster-foot"><span>Fish + foot</span><span class="poster-accent-gold">ARCH</span></div>
          </div>`;
      case 'lab-2':
        return `
          <div class="poster-card poster-lab-2">
            <div>
              <div class="poster-lab-kicker poster-accent-gold">LIVE WALLPAPERS</div>
              <div class="font-display poster-lab-title">MPVPAPER</div>
            </div>
            <div class="poster-terminal" style="color:#c7d2fe;">• kuroha_1080.mp4<br/>• japanese_aesthetic.mp4<br/>• systemd --user</div>
            <div class="poster-foot"><span>Shell Aliases</span><span class="poster-accent-cyan">FAST SWAP</span></div>
          </div>`;
      case 'lab-3':
        return `
          <div class="poster-card poster-lab-3">
            <div>
              <div class="poster-lab-kicker poster-accent-amber">AI CINEMA</div>
              <div class="font-display poster-lab-title">NGƯỜI GIEO NẮNG</div>
            </div>
            <div class="poster-copy">Documentary tribute honoring teachers at Trường THPT Thống Nhất B.</div>
            <div class="poster-foot"><span>Nov 2026</span><span class="poster-accent-gold">FILM</span></div>
          </div>`;
      case 'lab-4':
        return `
          <div class="poster-card poster-lab-4">
            <div>
              <div class="poster-lab-kicker poster-accent-cyan">TOOLING</div>
              <div class="font-display poster-lab-title">DEV WORKFLOW</div>
            </div>
            <div class="poster-terminal" style="color:#d0f0f7;">Cursor · Claude CLI<br/>VS Code · PlatformIO<br/>Firebase · RustDesk</div>
            <div class="poster-foot"><span>i5-6200U</span><span class="poster-accent-gold">LEAN</span></div>
          </div>`;
      default:
        return `<div class="poster-card poster-default"><span class="font-display poster-lab-title">${esc(title)}</span></div>`;
    }
  }

  // =========================================================================
  // 9. TOAST, THEME & APPLICATION STATE
  // =========================================================================
  const THEME_STORAGE_KEY = 'ln-portfolio-theme';
  let toastShowTimer = null;
  let toastHideTimer = null;

  function showToast(message) {
    const host = document.getElementById('toast-host');
    if (!host) return;
    clearTimeout(toastShowTimer);
    clearTimeout(toastHideTimer);
    host.innerHTML = `
      <div class="toast-pill" id="active-toast">
        <span class="toast-pill-icon" aria-hidden="true">${ICONS.check}</span>
        <span>${esc(message)}</span>
      </div>
    `;
    const pill = document.getElementById('active-toast');
    if (pill) {
      requestAnimationFrame(() => {
        pill.classList.add('is-shown');
      });
    }
    toastShowTimer = setTimeout(() => {
      const current = document.getElementById('active-toast');
      if (current) {
        current.classList.remove('is-shown');
        toastHideTimer = setTimeout(() => {
          if (host.contains(current)) host.innerHTML = '';
        }, 280);
      }
    }, 2400);
  }

  function getActiveTheme() {
    return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  }

  function parseSlugFromLocation() {
    const hashMatch = window.location.hash.match(/^#\/project\/([^/]+)$/);
    if (hashMatch) {
      const candidate = decodeURIComponent(hashMatch[1]);
      return PROJECTS.some((p) => p.slug === candidate) ? candidate : null;
    }
    const pathMatch = window.location.pathname.match(/\/project\/([^/]+)\/?$/);
    if (pathMatch) {
      const candidate = decodeURIComponent(pathMatch[1]);
      return PROJECTS.some((p) => p.slug === candidate) ? candidate : null;
    }
    return null;
  }

  const state = {
    theme: getActiveTheme(),
    portraitAuraPinned: false,
    profile: DEFAULT_PROFILE,
    activeSlug: parseSlugFromLocation(),
    activeSection: '',
    hoveredNavId: null,
    savedHomeScrollY: 0,
    projectFilter: 'all',
    achievementSlideIdx: 0,
    achHovered: false,
    lightboxItems: [],
    lightboxIndex: null,
    lastFocusedEl: null,
    mobileMenuOpen: false,
  };

  let themeTransitionTimer = null;

  function applyTheme(nextTheme, announce = false) {
    const theme = nextTheme === 'dark' ? 'dark' : 'light';
    state.theme = theme;
    if (announce && !isReducedMotion() && perfEngine.tier !== 'low') {
      clearTimeout(themeTransitionTimer);
      document.documentElement.classList.add('is-theme-transitioning');
      themeTransitionTimer = setTimeout(() => {
        document.documentElement.classList.remove('is-theme-transitioning');
      }, 340);
    }
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.style.colorScheme = theme;
    const meta = document.getElementById('meta-theme-color');
    if (meta) {
      meta.setAttribute('content', theme === 'dark' ? '#080d1f' : '#eef3f4');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {}

    const label = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
    document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
      btn.setAttribute('aria-label', label);
      btn.setAttribute('title', label);
      btn.setAttribute('aria-pressed', String(theme === 'dark'));
    });

    if (announce) {
      showToast(theme === 'dark' ? 'Dark mode enabled' : 'Light mode enabled');
    }
  }

  function renderThemeToggleButton() {
    const isDark = state.theme === 'dark';
    const label = isDark ? 'Switch to light mode' : 'Switch to dark mode';
    return `
      <button
        type="button"
        class="theme-toggle-btn"
        data-theme-toggle
        aria-label="${label}"
        aria-pressed="${isDark}"
        title="${label}"
      >
        <span class="theme-icon theme-icon-sun" aria-hidden="true">${ICONS.sun}</span>
        <span class="theme-icon theme-icon-moon" aria-hidden="true">${ICONS.moon}</span>
      </button>
    `;
  }

  // =========================================================================
  // 10. HTML TEMPLATES (SEMANTIC, ACCESSIBLE, ZERO INLINE BLOAT)
  // =========================================================================
  function renderHeader(p) {
    return `
      <header class="site-header" id="site-header">
        <div class="header-outer">
          <div class="header-bar">
            <a href="#top" class="header-brand" data-nav-home>
              <span class="brand-monogram" aria-hidden="true">${esc(p.monogram || 'LN')}</span>
              <span>${esc(p.fullName)}</span>
            </a>
            <nav class="header-nav" id="header-nav" aria-label="Sections">
              <span class="nav-active-pill" id="nav-active-pill" aria-hidden="true"></span>
              <ul class="header-nav-list" id="header-nav-list">
                ${NAV_SECTIONS.map(
                  (sec) =>
                    `<li><a href="#${sec.id}" class="header-nav-link" data-nav-sec="${sec.id}">${esc(sec.label)}</a></li>`,
                ).join('')}
              </ul>
            </nav>
            <div class="header-actions">
              ${renderThemeToggleButton()}
              <div class="header-cta-wrap">
                <a href="#contact" class="header-cta"><span>Contact</span>${ICONS.arrowUpRight}</a>
              </div>
              <button type="button" class="mobile-menu-btn" id="mobile-menu-toggle" aria-label="Toggle navigation menu" aria-expanded="false" aria-controls="mobile-dropdown">
                ${ICONS.menu}
              </button>
            </div>
          </div>
        </div>
        <div class="mobile-dropdown" id="mobile-dropdown" hidden>
          <ul>
            ${NAV_SECTIONS.map(
              (sec) =>
                `<li><a href="#${sec.id}" class="mobile-dropdown-link" data-mobile-sec="${sec.id}"><span>${esc(sec.label)}</span>${ICONS.arrowUpRight}</a></li>`,
            ).join('')}
            <li><a href="#contact" class="mobile-dropdown-cta" data-mobile-cta><span>Contact</span>${ICONS.arrowUpRight}</a></li>
          </ul>
        </div>
      </header>
    `;
  }

  function renderProjectCardsMarkup(list) {
    return list
      .map(
        (proj, idx) => `
      <li class="project-card reveal" style="--i:${idx};">
        ${CARD_BEAM_HTML}
        <button type="button" class="chamfer project-poster-btn" data-open-project="${esc(proj.slug)}" aria-label="Open ${esc(proj.title)} case study">
          <div class="project-poster-inner">
            ${renderPosterHtml(proj.posterKind, proj.image, proj.alt, proj.title)}
          </div>
          <span class="project-hover-badge" aria-hidden="true">
            <span>Case study</span>${ICONS.arrowUpRight}
          </span>
        </button>
        <div class="project-body">
          <div class="project-meta-row">
            <p class="kicker">${esc(proj.category)}</p>
            <div class="project-stack-mini" aria-label="Key technologies">
              ${(proj.stack || [])
                .slice(0, 3)
                .map((tech) => `<span>${esc(tech)}</span>`)
                .join('')}
            </div>
          </div>
          <h3 class="font-display project-title">${esc(proj.title)}</h3>
          <p class="project-summary">${esc(proj.summary)}</p>
          <div class="project-actions">
            <button type="button" class="chamfer btn-teal" data-open-project="${esc(proj.slug)}"><span>Details</span>${ICONS.arrowUpRight}</button>
            ${
              proj.liveUrl
                ? `<a href="${esc(safeUrl(proj.liveUrl))}" target="_blank" rel="noopener noreferrer" class="underline-link"><span>Live site</span>${ICONS.arrowUpRight}</a>`
                : ''
            }
          </div>
        </div>
      </li>`,
      )
      .join('');
  }

  function renderHome() {
    const p = state.profile;
    const latest = PROJECTS.find((item) => item.slug === p.latestProjectSlug) || PROJECTS[0];
    const filtered =
      state.projectFilter === 'all'
        ? PROJECTS
        : PROJECTS.filter((item) => item.filterGroup === state.projectFilter);

    const ach = ACHIEVEMENTS[0];
    const activeSlide = ach.slides[state.achievementSlideIdx] || ach.slides[0];

    return `
      <a href="#about" class="sr-only skip-link">Skip to content</a>
      ${renderHeader(p)}
      <main>
        <!-- HERO -->
        <section id="top" class="hero-section is-inview">
          <div class="ambient-aurora aurora-hero-1" aria-hidden="true"></div>
          <div class="ambient-aurora aurora-hero-2" aria-hidden="true"></div>
          ${renderTopoSvg(false, 0.4)}
          <div class="container hero-inner">
            <div class="hero-grid">
              <div class="hero-left">
                <div class="hero-status-badge">
                  <span class="live-dot" aria-hidden="true"></span>
                  <span>${esc(p.statusBadge)}</span>
                </div>
                <h1 class="font-display hero-title">
                  <span>${esc(p.firstName)}</span>
                  <span>${esc(p.lastName)}</span>
                </h1>
                <ul class="hero-meta">
                  <li><span class="hero-meta-icon" aria-hidden="true">${ICONS.mapPin}</span><span>${esc(p.location)}</span></li>
                  <li><span class="hero-meta-icon" aria-hidden="true">${ICONS.gradCap}</span><span>${esc(p.educationLine)}</span></li>
                  <li><span class="hero-meta-icon" aria-hidden="true">${ICONS.code}</span><span>${esc(p.focusLine)}</span></li>
                </ul>
              </div>

              <div class="hero-center">
                <div class="portrait-stage" id="hero-parallax">
                  <div class="portrait-glow" aria-hidden="true"></div>
                  <div class="portrait-mask ${state.portraitAuraPinned ? 'is-aura-toggled' : ''}" id="hero-portrait-lens">
                    <div class="portrait-border-aura" aria-hidden="true"></div>
                    <div class="portrait-border-beam" aria-hidden="true"></div>
                    <div class="portrait-clip">
                      <img
                        src="${esc(p.studioPortrait)}"
                        alt="Studio portrait of ${esc(p.fullName)}"
                        width="946"
                        height="1280"
                        decoding="async"
                        fetchpriority="high"
                        class="portrait-img portrait-studio"
                        id="hero-portrait-img"
                      />
                      <img
                        src="${esc(p.auraPortrait)}"
                        alt="Liquid chrome aura portrait of ${esc(p.fullName)}"
                        width="946"
                        height="1280"
                        loading="lazy"
                        decoding="async"
                        class="portrait-img portrait-aura"
                        id="hero-portrait-aura-img"
                      />
                      <div class="portrait-cursor-ring" id="portrait-cursor-ring" aria-hidden="true"></div>
                      <div class="portrait-fallback font-display" id="hero-portrait-fallback">
                        <span class="portrait-fallback-monogram">${esc(p.monogram || 'LN')}</span>
                        <span class="portrait-fallback-role">${esc(p.currentlyRole)}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <aside class="hero-right" aria-label="At a glance">
                <div class="bracket-frame bracket-hover spotlight-card telemetry-card">
                  ${bracketCorners(true)}
                  <div class="telemetry-head">
                    <p class="kicker">Currently</p>
                    <span class="live-dot" aria-hidden="true"></span>
                  </div>
                  <p class="telemetry-title">${esc(p.currentlyRole)}</p>
                  <p class="telemetry-sub">${esc(p.currentlyOrg)}</p>
                </div>

                <div class="bracket-frame bracket-hover spotlight-card telemetry-card telemetry-card-flush">
                  ${bracketCorners(true)}
                  <button type="button" class="telemetry-btn" data-open-project="${esc(latest.slug)}">
                    <div class="telemetry-head">
                      <p class="kicker">Latest project</p>
                      <span class="telemetry-arrow">${ICONS.arrowUpRight}</span>
                    </div>
                    <p class="telemetry-title">${esc(latest.title)}</p>
                    <p class="telemetry-sub">${esc(latest.category)}</p>
                    <svg viewBox="0 0 180 32" class="sparkline-svg" fill="none" aria-hidden="true">
                      <defs>
                        <linearGradient id="sparkAreaGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stop-color="currentColor" stop-opacity="0.26" />
                          <stop offset="100%" stop-color="currentColor" stop-opacity="0" />
                        </linearGradient>
                      </defs>
                      <path d="${HERO_SPARKLINE.area}" fill="url(#sparkAreaGrad)" />
                      <path d="${HERO_SPARKLINE.line}" stroke="currentColor" stroke-width="2" stroke-linecap="round" class="animate-spark" />
                      <circle cx="${HERO_SPARKLINE.endX}" cy="${HERO_SPARKLINE.endY}" r="3.2" fill="currentColor" class="spark-dot" />
                    </svg>
                  </button>
                </div>

                <div class="bracket-frame bracket-hover spotlight-card telemetry-card">
                  ${bracketCorners(true)}
                  <p class="kicker">At a glance</p>
                  <dl class="glance-grid">
                    <div><dt>Projects</dt><dd class="font-display tabular-nums" data-countup="${PROJECTS.length}">${PROJECTS.length}</dd></div>
                    <div><dt>Skills</dt><dd class="font-display tabular-nums" data-countup="${TOTAL_SKILL_COUNT}">${TOTAL_SKILL_COUNT}</dd></div>
                    <div><dt>Tracks</dt><dd class="font-display tabular-nums" data-countup="${SAAS_VENTURES.length + 1}">${SAAS_VENTURES.length + 1}</dd></div>
                  </dl>
                </div>
              </aside>
            </div>

            <div class="hero-bottom">
              <div class="scroll-cue" aria-hidden="true">
                <span class="scroll-cue-line"></span>
                <span>Scroll to explore</span>
              </div>
              <a href="#projects" class="view-projects-btn">
                ${CARD_BEAM_HTML}
                <span class="btn-tick-tr" aria-hidden="true"></span>
                <span class="btn-tick-bl" aria-hidden="true"></span>
                <span>View projects</span>
                ${ICONS.arrowUpRight}
              </a>
            </div>
          </div>
        </section>

        <!-- ABOUT -->
        <section id="about" class="section-dark">
          <div class="ambient-aurora aurora-dark-1" aria-hidden="true"></div>
          <div class="ambient-aurora aurora-dark-2" aria-hidden="true"></div>
          ${renderTopoSvg(true, 1.2)}
          <div class="container">
            <div class="section-head reveal reveal-wipe">
              <h2 class="font-display section-h2 section-h2-invert">About</h2>
              <div class="section-sub-right">
                <p class="kicker kicker-yellow">Who I am</p>
                <p class="section-sub-caption section-sub-caption-dark">${esc(p.location)}</p>
              </div>
            </div>
            <div class="about-grid-wrap">
              <div class="about-copy reveal" style="--i:0;">
                <p class="about-lead">${esc(p.aboutParagraphs[0])}</p>
                <p class="about-secondary">${esc(p.aboutParagraphs[1])}</p>
              </div>
              <dl class="about-cards">
                ${p.aboutGrid
                  .map(
                    (item, idx) => `
                  <div class="bracket-frame bracket-dark bracket-hover spotlight-card about-card reveal" style="--i:${idx};">
                    ${bracketCorners(true)}
                    <dt class="kicker kicker-yellow">${esc(item.label)}</dt>
                    <dd>${esc(item.value)}</dd>
                  </div>`,
                  )
                  .join('')}
              </dl>
            </div>
          </div>
        </section>

        <!-- KHKT / ACHIEVEMENTS -->
        <section id="achievements" class="section-light">
          ${renderTopoSvg(false, 2.5)}
          <div class="container">
            <div class="section-head reveal reveal-wipe">
              <h2 class="font-display section-h2">KHKT &amp; Research</h2>
              <div class="section-sub-right">
                <p class="kicker">Student Engineering</p>
                <p class="section-sub-caption">Hardware &amp; Software</p>
              </div>
            </div>

            <div class="bracket-frame spotlight-card ach-card reveal" style="--i:1;">
              ${bracketCorners()}
              <div class="ach-grid">
                <div class="ach-media-col">
                  <div class="chamfer ach-carousel-box" id="ach-carousel-box">
                    <span class="ach-zoom-hint" aria-hidden="true">${ICONS.zoom}<span>Inspect</span></span>
                    <button type="button" class="ach-inspect-btn" id="ach-inspect-btn" data-ach-inspect aria-label="Inspect ${esc(activeSlide.caption)}">
                      <div class="ach-slide-stage" id="ach-slide-stage">
                        ${ach.slides
                          .map(
                            (s, i) => `
                          <div class="ach-slide ${i === state.achievementSlideIdx ? 'is-current' : ''}" data-ach-slide="${i}">
                            ${renderPosterHtml(s.posterKind, s.image, s.alt, ach.titleAccent)}
                          </div>`,
                          )
                          .join('')}
                      </div>
                    </button>
                    <div class="ach-caption-bar" id="ach-caption-bar">${esc(activeSlide.caption)}</div>
                    <div class="ach-controls">
                      <button type="button" class="ach-arrow-btn" data-ach-step="-1" aria-label="Previous slide">${ICONS.chevronLeft}</button>
                      <div class="ach-dots">
                        ${ach.slides
                          .map(
                            (s, i) =>
                              `<button type="button" class="ach-dot ${i === state.achievementSlideIdx ? 'is-active' : ''}" data-ach-dot="${i}" aria-label="Slide ${i + 1} of ${ach.slides.length}"></button>`,
                          )
                          .join('')}
                      </div>
                      <button type="button" class="ach-arrow-btn" data-ach-step="1" aria-label="Next slide">${ICONS.chevronRight}</button>
                    </div>
                    <div class="ach-progress-track" aria-hidden="true">
                      <div class="ach-progress-fill" id="ach-progress-fill"></div>
                    </div>
                  </div>
                  <div class="chamfer champion-ribbon">${ICONS.award}<span>${esc(ach.badge)}</span></div>
                </div>

                <div class="ach-details-col">
                  <p class="kicker">${esc(ach.kicker)}</p>
                  <h3 class="font-display ach-title">
                    ${esc(ach.titleTop)}
                    <span>${esc(ach.titleAccent)}</span>
                  </h3>
                  <p class="ach-desc">${esc(ach.description)}</p>
                  <dl class="ach-strip">
                    <div><dt>Event</dt><dd>${esc(ach.event)}</dd></div>
                    <div><dt>Year</dt><dd class="tabular-nums">${esc(ach.date)}</dd></div>
                    <div><dt>Role</dt><dd>${esc(ach.role)}</dd></div>
                  </dl>
                  <div class="tag-row">
                    ${ach.tags.map((t) => `<span class="tag-box">${esc(t)}</span>`).join('')}
                  </div>
                  <div class="text-links-row">
                    <button type="button" class="underline-link" data-open-project="${esc(ach.storySlug)}"><span>System details</span>${ICONS.arrowUpRight}</button>
                    <button type="button" class="underline-link" data-open-project="${esc(ach.startupSlug)}"><span>See LYRA Music</span>${ICONS.arrowUpRight}</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- SKILLS -->
        <section id="skills" class="section-light section-alt">
          ${renderTopoSvg(false, 3.7)}
          <div class="container">
            <div class="section-head reveal reveal-wipe">
              <h2 class="font-display section-h2">Skills</h2>
              <div class="section-sub-right">
                <p class="kicker">What I work with</p>
                <p class="section-sub-caption">${SKILL_GROUPS.length} core domains</p>
              </div>
            </div>

            <div class="skills-grid">
              ${SKILL_GROUPS.map(
                (g, gIdx) => `
                <article class="bracket-frame bracket-hover spotlight-card skill-card reveal" style="--i:${gIdx};">
                  ${bracketCorners(true)}
                  <div class="skill-card-head">
                    <p class="kicker">${esc(g.kicker)}</p>
                    <span class="skill-index tabular-nums">0${gIdx + 1}</span>
                  </div>
                  <h3 class="font-display">${esc(g.title)}</h3>
                  <p class="desc">${esc(g.description)}</p>
                  <ul class="skill-list">
                    ${g.items
                      .map((item) => {
                        const icon = SKILL_ICON_MAP[item.iconKey] || {
                          color: 'var(--accent-teal)',
                          svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4"/></svg>',
                        };
                        return `<li><span class="skill-chip"><span class="skill-glyph" aria-hidden="true" style="color:${icon.color};">${icon.svg}</span><span>${esc(item.name)}</span></span></li>`;
                      })
                      .join('')}
                  </ul>
                </article>`,
              ).join('')}
            </div>
          </div>
        </section>

        <!-- PROJECTS -->
        <section id="projects" class="section-light">
          ${renderTopoSvg(false, 4.8)}
          <div class="container">
            <div class="section-head reveal reveal-wipe">
              <h2 class="font-display section-h2">Projects</h2>
              <div class="filter-bar-scroll">
                <div class="filter-bar" id="project-filter-bar" role="group" aria-label="Filter projects by category">
                  <span class="filter-active-pill" id="filter-active-pill" aria-hidden="true"></span>
                  ${PROJECT_FILTER_TABS.map(
                    (tab) =>
                      `<button type="button" class="filter-btn ${state.projectFilter === tab.id ? 'is-active' : ''}" data-filter="${tab.id}" aria-pressed="${state.projectFilter === tab.id}"><span>${tab.label}</span><span class="filter-count tabular-nums">${FILTER_COUNTS[tab.id]}</span></button>`,
                  ).join('')}
                </div>
              </div>
            </div>

            <ul class="projects-grid" id="projects-grid">
              ${renderProjectCardsMarkup(filtered)}
            </ul>
          </div>
        </section>

        <!-- FEATURED BUILDS & LAB -->
        <section id="business" class="section-light section-alt">
          ${renderTopoSvg(false, 6.1)}
          <div class="container">
            <div class="section-head reveal reveal-wipe">
              <h2 class="font-display section-h2">Featured Lab</h2>
              <div class="section-sub-right">
                <p class="kicker">Active builds</p>
                <p class="section-sub-caption">Web, IoT &amp; Linux</p>
              </div>
            </div>

            <div class="sub-divider">
              <p class="kicker">Flagship</p>
              <div class="sub-divider-row">
                <h3 class="font-display">Core platforms</h3>
                <p class="sub-divider-note">Built &amp; deployed by me</p>
              </div>
            </div>

            <ul class="saas-list">
              ${SAAS_VENTURES.map((v, idx) => {
                const rev = idx % 2 === 1;
                const isBlue = v.accentColor === 'blue';
                return `
                  <li class="reveal" style="--i:${idx};">
                    <article class="bracket-frame spotlight-card saas-card">
                      ${bracketCorners()}
                      <div class="saas-visual-col ${rev ? 'is-reversed' : ''}">
                        <span class="status-pill"><span class="live-dot" aria-hidden="true"></span><span>${esc(v.status)}</span></span>
                        <div class="tilted-frame ${rev ? 'tilt-right' : ''}">
                          <div class="chamfer tilted-box">
                            ${renderPosterHtml(v.posterKind, v.image, v.alt, v.title)}
                          </div>
                        </div>
                        <p class="saas-domain">${esc(v.domain)}</p>
                      </div>
                      <div class="saas-body-col ${rev ? 'is-reversed' : ''}">
                        <p class="kicker">${esc(v.kicker)}</p>
                        <h3 class="font-display saas-title">${esc(v.title)}</h3>
                        <p class="saas-tagline ${isBlue ? 'saas-tagline-blue' : ''}">${esc(v.tagline)}</p>
                        <p class="ach-desc">${esc(v.description)}</p>
                        <ul class="saas-bullets">
                          ${v.bullets
                            .map(
                              (b) =>
                                `<li><span class="saas-bullet-icon ${isBlue ? 'saas-bullet-icon-blue' : ''}">${ICONS.check}</span><span>${esc(b)}</span></li>`,
                            )
                            .join('')}
                        </ul>
                        <div class="tag-row">
                          ${v.tags.map((t) => `<span class="tag-box">${esc(t)}</span>`).join('')}
                        </div>
                        <div class="saas-footer">
                          <button type="button" class="underline-link" data-open-project="${esc(v.detailSlug)}"><span>${esc(v.detailLabel)}</span>${ICONS.arrowUpRight}</button>
                          <a href="${esc(safeUrl(v.visitUrl))}" target="_blank" rel="noopener noreferrer" class="chamfer btn-teal ${isBlue ? 'btn-blue' : ''}"><span>Open link</span>${ICONS.arrowUpRight}</a>
                        </div>
                      </div>
                    </article>
                  </li>`;
              }).join('')}
            </ul>

            <div class="sub-divider sub-divider-spaced">
              <p class="kicker">Personal Space</p>
              <div class="sub-divider-row">
                <h3 class="font-display">Linux &amp; creative craft</h3>
                <p class="sub-divider-note">Daily environment &amp; AI video</p>
              </div>
            </div>

            <div class="bracket-frame spotlight-card retail-box reveal" style="--i:1;">
              ${bracketCorners()}
              <div class="retail-head">
                <div class="retail-brand">
                  <div class="retail-emblem">
                    <span class="font-display retail-emblem-main">LN</span>
                    <span class="retail-emblem-sub">Lab</span>
                  </div>
                  <div>
                    <p class="kicker">${esc(RETAIL_VENTURE.kicker)}</p>
                    <h3 class="font-display retail-title">${esc(RETAIL_VENTURE.title)}</h3>
                    <p class="retail-desc">${esc(RETAIL_VENTURE.description)}</p>
                    <div class="tag-row">
                      ${RETAIL_VENTURE.tags.map((t) => `<span class="tag-box">${esc(t)}</span>`).join('')}
                    </div>
                  </div>
                </div>
                <div class="retail-links">
                  ${RETAIL_VENTURE.links
                    .map(
                      (l) =>
                        `<a href="${esc(safeUrl(l.url))}" target="_blank" rel="noopener noreferrer" class="btn-outline-teal"><span>${esc(l.label)}</span>${ICONS.arrowUpRight}</a>`,
                    )
                    .join('')}
                </div>
              </div>

              <ul class="posters-grid" aria-label="${esc(RETAIL_VENTURE.title)} cards">
                ${RETAIL_VENTURE.posters
                  .map(
                    (poster, idx) => `
                  <li>
                    <button type="button" class="chamfer retail-poster-btn" data-retail-poster="${idx}" aria-label="Open card ${idx + 1}: ${esc(poster.title)}">
                      ${renderPosterHtml(poster.posterKind, null, poster.title, poster.title)}
                    </button>
                  </li>`,
                  )
                  .join('')}
              </ul>
            </div>
          </div>
        </section>
      </main>

      <!-- CONTACT FOOTER -->
      <footer id="contact" class="site-footer">
        <div class="ambient-aurora aurora-dark-1" aria-hidden="true"></div>
        ${renderTopoSvg(true, 7.4)}
        <div class="container">
          <div class="footer-grid">
            <div class="footer-left reveal reveal-wipe">
              <h2 class="font-display footer-h2 section-h2">
                <span>${esc(p.contactHeadlineTop)}</span>
                <span>${esc(p.contactHeadlineBottom)}</span>
              </h2>
              <p class="footer-sub">${esc(p.contactSubline)}</p>
              <div class="footer-time-badge">
                <span class="live-dot" aria-hidden="true"></span>
                <span>Dong Nai City · <strong id="local-time-clock" class="tabular-nums footer-clock-strong">--:-- ICT</strong></span>
              </div>
            </div>
            <ul class="contact-list">
              ${p.contacts
                .map((c, cIdx) => {
                  const ext = c.href.startsWith('http');
                  return `
                  <li class="reveal" style="--i:${cIdx};">
                    <div class="bracket-frame bracket-dark bracket-hover spotlight-card contact-link-box">
                      ${bracketCorners(true)}
                      <a href="${esc(safeUrl(c.href))}" ${ext ? 'target="_blank" rel="noopener noreferrer"' : ''} class="contact-link">
                        <span class="contact-label">${esc(c.label)}</span>
                        <span class="contact-val">${esc(c.value)}</span>
                        <span class="contact-arrow">${ICONS.arrowUpRight}</span>
                      </a>
                      ${
                        c.copyValue
                          ? `<button type="button" class="contact-copy-btn" data-copy-text="${esc(c.copyValue)}" aria-label="Copy ${esc(c.label)} address">${ICONS.copy}<span>Copy</span></button>`
                          : ''
                      }
                    </div>
                  </li>`;
                })
                .join('')}
            </ul>
          </div>
          <div class="footer-bottom">
            <span class="font-display footer-brand">${esc(p.fullName)}</span>
            <div class="footer-bottom-right">
              <span class="footer-credit">${esc(p.footerCredit)}</span>
              <a href="#top" class="back-top-btn"><span>Back to top</span>${ICONS.arrowUp}</a>
            </div>
          </div>
        </div>
      </footer>
    `;
  }

  function renderProjectDetail(project) {
    const idx = PROJECTS.findIndex((p) => p.slug === project.slug);
    const prev = idx > 0 ? PROJECTS[idx - 1] : PROJECTS[PROJECTS.length - 1];
    const next = idx < PROJECTS.length - 1 ? PROJECTS[idx + 1] : PROJECTS[0];

    return `
      <div class="detail-view">
        <header class="detail-header">
          <div class="detail-header-inner">
            <button type="button" data-back-restore class="detail-back-pill">
              ${ICONS.arrowLeft}<span>Portfolio</span>
            </button>
            <button type="button" data-back-home class="font-display detail-brand-btn">
              ${esc(state.profile.fullName)}
            </button>
            <div class="detail-header-right">
              <span class="font-mono detail-meta-label">${esc(project.year)} · ${esc(project.title)}</span>
              ${renderThemeToggleButton()}
            </div>
          </div>
        </header>

        <main class="detail-main is-inview">
          ${renderTopoSvg(false, 9.2)}
          <div class="container detail-container-top">
            <div class="chamfer-lg detail-banner">
              ${renderPosterHtml(project.posterKind, project.image, project.alt, project.title)}
            </div>
          </div>

          <div class="marquee-ribbon" aria-label="Project highlights banner">
            <div class="marquee-track">
              ${project.marqueeItems
                .map(
                  (text, mIdx) =>
                    `<span class="font-display marquee-item">${mIdx > 0 ? '<span class="marquee-star" aria-hidden="true">✦</span>' : ''}<span>${esc(text)}</span></span>`,
                )
                .join('')}
            </div>
          </div>

          <div class="container detail-container-body">
            <div class="detail-body-grid">
              <div class="detail-left">
                <h1 class="font-display detail-title">${esc(project.title)}</h1>
                <dl class="detail-role-grid">
                  <div class="bracket-frame spotlight-card detail-card">
                    ${bracketCorners(true)}
                    <dt class="kicker">Role</dt>
                    <dd class="detail-role-val">${esc(project.role)}</dd>
                  </div>
                  <div class="bracket-frame spotlight-card detail-card">
                    ${bracketCorners(true)}
                    <dt class="kicker">Team</dt>
                    <dd class="detail-role-val">${esc(project.team)}</dd>
                  </div>
                </dl>
                ${
                  project.liveUrl
                    ? `<div class="detail-cta-row"><a href="${esc(safeUrl(project.liveUrl))}" target="_blank" rel="noopener noreferrer" class="chamfer btn-teal detail-cta-btn"><span>Visit live project</span>${ICONS.arrowUpRight}</a></div>`
                    : ''
                }
              </div>

              <div class="detail-right detail-right-stack">
                <div>
                  <p class="kicker">— ${esc(project.category)}</p>
                  <p class="detail-overview">${esc(project.overview)}</p>
                </div>

                <dl class="detail-metrics">
                  ${project.metrics
                    .map(
                      (m) =>
                        `<div><dt class="font-mono detail-metric-label">${esc(m.label)}</dt><dd class="font-display tabular-nums detail-metric-val">${esc(m.value)}</dd></div>`,
                    )
                    .join('')}
                </dl>

                <div class="detail-two-col">
                  <div class="bracket-frame spotlight-card detail-card detail-card-lg">
                    ${bracketCorners(true)}
                    <h2 class="kicker">The Challenge</h2>
                    <p class="detail-card-copy">${esc(project.problem)}</p>
                  </div>
                  <div class="bracket-frame spotlight-card detail-card detail-card-lg">
                    ${bracketCorners(true)}
                    <h2 class="kicker">The Solution</h2>
                    <p class="detail-card-copy">${esc(project.solution)}</p>
                  </div>
                </div>

                <div>
                  <h2 class="kicker">Key Highlights</h2>
                  <ul class="detail-highlights-list">
                    ${project.highlights
                      .map((h) => `<li>${ICONS.checkCircle}<span>${esc(h)}</span></li>`)
                      .join('')}
                  </ul>
                </div>

                <div>
                  <h2 class="kicker">Tech Stack</h2>
                  <div class="tag-row detail-stack-row">
                    ${project.stack.map((t) => `<span class="tag-box detail-tag">${esc(t)}</span>`).join('')}
                  </div>
                </div>
              </div>
            </div>

            <nav class="detail-nav" aria-label="Adjacent projects">
              <button type="button" class="bracket-frame bracket-hover detail-adj-btn" data-open-project="${esc(prev.slug)}">
                ${bracketCorners(true)}
                <span class="detail-adj-inner">
                  <span class="detail-adj-arrow">${ICONS.arrowLeft}</span>
                  <span>
                    <span class="font-mono detail-adj-kicker">Previous project</span>
                    <span class="font-display detail-adj-title">${esc(prev.title)}</span>
                  </span>
                </span>
              </button>
              <button type="button" class="bracket-frame bracket-hover detail-adj-btn is-next" data-open-project="${esc(next.slug)}">
                ${bracketCorners(true)}
                <span class="detail-adj-inner">
                  <span>
                    <span class="font-mono detail-adj-kicker">Next project</span>
                    <span class="font-display detail-adj-title">${esc(next.title)}</span>
                  </span>
                  <span class="detail-adj-arrow">${ICONS.arrowRight}</span>
                </span>
              </button>
            </nav>
          </div>
        </main>
      </div>
    `;
  }

  function renderLightbox() {
    const item = state.lightboxIndex !== null ? state.lightboxItems[state.lightboxIndex] : null;
    if (!item) return `<div class="modal-backdrop" id="lightbox-modal" hidden></div>`;
    const total = state.lightboxItems.length;
    return `
      <div class="modal-backdrop" id="lightbox-modal" role="dialog" aria-modal="true" aria-label="${esc(item.title)}">
        <div class="lightbox-box" id="lightbox-box">
          <div class="lightbox-head">
            <div>
              <p class="kicker kicker-yellow" id="lightbox-kicker">${esc(item.subtitle || `Item ${state.lightboxIndex + 1} of ${total}`)}</p>
              <h3 class="font-display lightbox-title" id="lightbox-title">${esc(item.title)}</h3>
            </div>
            <button type="button" id="lightbox-close-btn" class="lightbox-close-btn" data-lb-close aria-label="Close lightbox">
              ${ICONS.close}
            </button>
          </div>
          <div class="chamfer lightbox-media" id="lightbox-media">
            ${renderPosterHtml(item.posterKind || 'image', item.image, item.alt || item.title, item.title)}
          </div>
          ${
            total > 1
              ? `<div class="lightbox-foot">
                  <button type="button" data-lb-step="-1" class="lightbox-nav-btn">${ICONS.chevronLeft}<span>Prev</span></button>
                  <span class="font-mono tabular-nums lightbox-counter" id="lightbox-counter">${state.lightboxIndex + 1} / ${total}</span>
                  <button type="button" data-lb-step="1" class="lightbox-nav-btn"><span>Next</span>${ICONS.chevronRight}</button>
                </div>`
              : ''
          }
        </div>
      </div>
    `;
  }

  // =========================================================================
  // 11. DOM CACHE, ZERO-REFLOW SCROLL PIPELINE & RESOURCE LIFECYCLE
  // =========================================================================
  const domCache = {
    appEl: null,
    progressBarEl: null,
    headerEl: null,
    navEl: null,
    navListEl: null,
    navLinks: [],
    mobileLinks: [],
    mobileToggleEl: null,
    mobileDropEl: null,
    filterBarEl: null,
    projectsGridEl: null,
    heroSectionEl: null,
    heroParallaxEl: null,
    achBoxEl: null,
    achFillEl: null,
    clockEl: null,
  };

  const layoutCache = {
    maxScroll: 1,
    viewportH: window.innerHeight || 800,
    sections: [],
    navMetrics: new Map(),
    headerScrolled: false,
    headerHidden: false,
  };

  const activeObservers = [];
  let routeTransitionTimer = null;
  let filterSwitchTimer = null;
  let mobileCloseTimer = null;
  let resizeRafId = null;

  function registerObserver(obs) {
    if (obs) activeObservers.push(obs);
    return obs;
  }

  function cleanupViewResources() {
    while (activeObservers.length) {
      const obs = activeObservers.pop();
      try {
        obs.disconnect();
      } catch {}
    }
    stopAchAutoplay();
    stopHeroParallaxLoop();
    stopPortraitLensLoop();
    stopLocalClock();
    clearTimeout(filterSwitchTimer);
    clearTimeout(mobileCloseTimer);

    if (spotRaf) {
      cancelAnimationFrame(spotRaf);
      spotRaf = null;
    }
    spotTargetCard = null;
    spotCachedRect = null;

    domCache.headerEl = null;
    domCache.navEl = null;
    domCache.navListEl = null;
    domCache.navLinks = [];
    domCache.mobileLinks = [];
    domCache.mobileToggleEl = null;
    domCache.mobileDropEl = null;
    domCache.filterBarEl = null;
    domCache.projectsGridEl = null;
    domCache.heroSectionEl = null;
    domCache.heroParallaxEl = null;
    domCache.achBoxEl = null;
    domCache.achFillEl = null;
    domCache.clockEl = null;
  }

  function refreshDomAndLayoutCache() {
    domCache.appEl = document.getElementById('app');
    domCache.progressBarEl = document.getElementById('scroll-progress-bar');
    domCache.headerEl = document.getElementById('site-header');
    domCache.navEl = document.getElementById('header-nav');
    domCache.navListEl = document.getElementById('header-nav-list');
    domCache.navLinks = domCache.navListEl
      ? Array.from(domCache.navListEl.querySelectorAll('[data-nav-sec]'))
      : [];
    domCache.mobileDropEl = document.getElementById('mobile-dropdown');
    domCache.mobileToggleEl = document.getElementById('mobile-menu-toggle');
    domCache.mobileLinks = domCache.mobileDropEl
      ? Array.from(domCache.mobileDropEl.querySelectorAll('[data-mobile-sec]'))
      : [];
    domCache.filterBarEl = document.getElementById('project-filter-bar');
    domCache.projectsGridEl = document.getElementById('projects-grid');
    domCache.heroSectionEl = document.getElementById('top');
    domCache.heroParallaxEl = document.getElementById('hero-parallax');
    domCache.achBoxEl = document.getElementById('ach-carousel-box');
    domCache.achFillEl = document.getElementById('ach-progress-fill');
    domCache.clockEl = document.getElementById('local-time-clock');

    layoutCache.headerScrolled = Boolean(
      domCache.headerEl && domCache.headerEl.classList.contains('is-scrolled'),
    );
    layoutCache.headerHidden = Boolean(
      domCache.headerEl && domCache.headerEl.classList.contains('is-hidden'),
    );

    recomputeLayoutMetrics();
  }

  function recomputeLayoutMetrics() {
    layoutCache.viewportH = window.innerHeight || 800;
    layoutCache.maxScroll = Math.max(
      1,
      document.documentElement.scrollHeight - layoutCache.viewportH,
    );
    spotCachedRect = null;
    invalidateHeroRects();

    if (state.activeSlug) {
      layoutCache.sections = [];
      layoutCache.navMetrics.clear();
      return;
    }

    const secs = [];
    for (let i = 0; i < NAV_SECTIONS.length; i++) {
      const id = NAV_SECTIONS[i].id;
      const el = document.getElementById(id);
      if (el) {
        secs.push({ id, top: el.offsetTop });
      }
    }
    layoutCache.sections = secs;

    layoutCache.navMetrics.clear();
    if (domCache.navListEl && domCache.navLinks.length) {
      const base = domCache.navListEl.offsetLeft;
      for (let i = 0; i < domCache.navLinks.length; i++) {
        const link = domCache.navLinks[i];
        const secId = link.getAttribute('data-nav-sec');
        if (secId) {
          layoutCache.navMetrics.set(secId, {
            x: base + link.offsetLeft,
            w: link.offsetWidth,
          });
        }
      }
    }
  }

  // Smooth anchor scrolling (interruptible, no wheel hijacking)
  let smoothCurrentY = window.scrollY;
  let smoothTargetY = window.scrollY;
  let smoothRafId = null;
  let smoothLastTs = 0;
  let lastHeaderScrollY = window.scrollY;
  let scrollFramePending = false;

  function cancelAnchorScroll() {
    if (smoothRafId) {
      cancelAnimationFrame(smoothRafId);
      smoothRafId = null;
    }
  }

  function updateScrollProgress(y) {
    const bar = domCache.progressBarEl;
    if (!bar) return;
    const ratio = Math.max(0, Math.min(1, y / layoutCache.maxScroll));
    bar.style.transform = `scaleX(${ratio.toFixed(4)})`;
  }

  function updateHeaderScroll(y) {
    const hdr = domCache.headerEl;
    if (!hdr) return;
    const shouldScroll = y > 44;
    if (shouldScroll !== layoutCache.headerScrolled) {
      layoutCache.headerScrolled = shouldScroll;
      hdr.classList.toggle('is-scrolled', shouldScroll);
    }

    let shouldHide = layoutCache.headerHidden;
    if (state.mobileMenuOpen || y < 480) {
      shouldHide = false;
    } else if (y > lastHeaderScrollY + 12) {
      shouldHide = true;
    } else if (y < lastHeaderScrollY - 8) {
      shouldHide = false;
    }

    if (shouldHide !== layoutCache.headerHidden) {
      layoutCache.headerHidden = shouldHide;
      hdr.classList.toggle('is-hidden', shouldHide);
    }
    lastHeaderScrollY = y;
  }

  function updateNavActivePill(targetId) {
    const nav = domCache.navEl;
    if (!nav) return;

    const effectiveId = state.hoveredNavId || targetId || state.activeSection;
    if (!effectiveId) {
      nav.style.setProperty('--pill-opacity', '0');
      return;
    }

    const cached = layoutCache.navMetrics.get(effectiveId);
    if (cached && cached.w > 0) {
      nav.style.setProperty('--pill-x', `${cached.x}px`);
      nav.style.setProperty('--pill-w', `${cached.w}px`);
      nav.style.setProperty('--pill-opacity', '1');
      return;
    }

    const list = domCache.navListEl;
    if (!list) return;
    let activeLink = null;
    for (let i = 0; i < domCache.navLinks.length; i++) {
      if (domCache.navLinks[i].getAttribute('data-nav-sec') === effectiveId) {
        activeLink = domCache.navLinks[i];
        break;
      }
    }
    if (!activeLink) {
      nav.style.setProperty('--pill-opacity', '0');
      return;
    }

    const x = list.offsetLeft + activeLink.offsetLeft;
    const w = activeLink.offsetWidth;
    layoutCache.navMetrics.set(effectiveId, { x, w });
    nav.style.setProperty('--pill-x', `${x}px`);
    nav.style.setProperty('--pill-w', `${w}px`);
    nav.style.setProperty('--pill-opacity', '1');
  }

  function updateScrollSpy(y) {
    if (state.activeSlug) return;
    const probe = y + layoutCache.viewportH * 0.34;
    let current = '';

    const secs = layoutCache.sections;
    for (let i = 0; i < secs.length; i++) {
      if (probe >= secs[i].top - 40) {
        current = secs[i].id;
      }
    }
    if (y < 180) current = '';

    if (current !== state.activeSection) {
      state.activeSection = current;
      for (let i = 0; i < domCache.navLinks.length; i++) {
        const link = domCache.navLinks[i];
        link.classList.toggle('is-active', link.getAttribute('data-nav-sec') === current);
      }
      for (let i = 0; i < domCache.mobileLinks.length; i++) {
        const link = domCache.mobileLinks[i];
        link.classList.toggle('is-active', link.getAttribute('data-mobile-sec') === current);
      }
      updateNavActivePill(current);
    }
  }

  function updateFilterActivePill() {
    const bar = domCache.filterBarEl;
    if (!bar) return;
    const activeBtn = bar.querySelector(`.filter-btn[data-filter="${state.projectFilter}"]`);
    if (!activeBtn) {
      bar.classList.remove('has-pill');
      bar.style.setProperty('--fpill-opacity', '0');
      return;
    }
    bar.classList.add('has-pill');
    bar.style.setProperty('--fpill-x', `${activeBtn.offsetLeft}px`);
    bar.style.setProperty('--fpill-w', `${activeBtn.offsetWidth}px`);
    bar.style.setProperty('--fpill-opacity', '1');
  }

  function onScrollVisualUpdate() {
    scrollFramePending = false;

    const y = window.scrollY;
    spotCachedRect = null;
    if (heroLensRect) heroLensRect = null;

    updateHeaderScroll(y);
    updateScrollProgress(y);
    updateScrollSpy(y);

    if (y >= layoutCache.maxScroll - 48) {
      document.querySelectorAll('.reveal:not(.is-visible)').forEach((n) => {
        n.classList.add('is-visible');
      });
    }

    if (heroInViewport && perfEngine.tier === 'high') {
      scheduleHeroParallax();
    }
  }

  function requestScrollVisualUpdate() {
    if (!scrollFramePending) {
      scrollFramePending = true;
      requestAnimationFrame(onScrollVisualUpdate);
    }
  }

  function setImmediateScroll(y) {
    cancelAnchorScroll();
    recomputeLayoutMetrics();
    const clamped = Math.max(0, Math.min(layoutCache.maxScroll, y));
    smoothCurrentY = clamped;
    smoothTargetY = clamped;
    lastHeaderScrollY = clamped;
    window.scrollTo(0, clamped);
    onScrollVisualUpdate(performance.now());
  }

  function stepSmoothAnchorScroll(ts) {
    if (state.lightboxIndex !== null || document.hidden) {
      smoothRafId = null;
      return;
    }
    const now = ts || performance.now();
    const dt = Math.min(0.05, Math.max(0.001, (now - smoothLastTs) / 1000));
    smoothLastTs = now;
    const diff = smoothTargetY - smoothCurrentY;
    if (Math.abs(diff) < 0.6) {
      window.scrollTo(0, Math.round(smoothTargetY));
      smoothCurrentY = smoothTargetY;
      smoothRafId = null;
      onScrollVisualUpdate(now);
      return;
    }
    const alpha = 1 - Math.exp(-11.8 * dt);
    smoothCurrentY += diff * alpha;
    window.scrollTo(0, smoothCurrentY);
    onScrollVisualUpdate();
    smoothRafId = requestAnimationFrame(stepSmoothAnchorScroll);
  }

  let lastWheelTs = 0;

  function isLikelyPrecisionTouchpad(e, dtMs) {
    if (e.deltaMode !== 0) return false;
    if (Math.abs(e.deltaX) > 0) return true;
    if (!Number.isInteger(e.deltaY)) return true;
    if (Math.abs(e.deltaY) < 46 && dtMs < 38) return true;
    return false;
  }

  function handleSmoothMouseWheel(e) {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    if (state.lightboxIndex !== null || isReducedMotion() || perfEngine.tier === 'low') return;
    if (e.target && e.target.closest && e.target.closest('.modal-backdrop, .filter-bar-scroll')) {
      return;
    }

    const now = performance.now();
    const dtMs = now - lastWheelTs;
    lastWheelTs = now;

    if (isLikelyPrecisionTouchpad(e, dtMs)) {
      cancelAnchorScroll();
      smoothCurrentY = window.scrollY;
      smoothTargetY = window.scrollY;
      return;
    }

    e.preventDefault();
    if (!smoothRafId) {
      smoothCurrentY = window.scrollY;
      smoothTargetY = window.scrollY;
    }
    let dy = e.deltaY;
    if (e.deltaMode === 1) dy *= 38;
    else if (e.deltaMode === 2) dy *= layoutCache.viewportH * 0.85;

    smoothTargetY = Math.max(0, Math.min(layoutCache.maxScroll, smoothTargetY + dy));
    if (!smoothRafId) {
      smoothLastTs = now;
      smoothRafId = requestAnimationFrame(stepSmoothAnchorScroll);
    }
  }

  function animateScrollTo(targetY) {
    recomputeLayoutMetrics();
    const clamped = Math.max(0, Math.min(layoutCache.maxScroll, targetY));
    if (isReducedMotion() || perfEngine.tier === 'low') {
      setImmediateScroll(clamped);
      return;
    }
    smoothCurrentY = window.scrollY;
    smoothTargetY = clamped;
    if (!smoothRafId) {
      smoothLastTs = performance.now();
      smoothRafId = requestAnimationFrame(stepSmoothAnchorScroll);
    }
  }

  // =========================================================================
  // 12. CACHED-RECT SPOTLIGHT, HERO PARALLAX & PORTRAIT LENS
  // =========================================================================
  let spotRaf = null;
  let spotTargetCard = null;
  let spotCachedRect = null;
  let spotClientX = 0;
  let spotClientY = 0;

  function handleGlobalPointerMove(e) {
    if (perfEngine.tier === 'low' || e.pointerType !== 'mouse' || document.hidden) return;
    const card = e.target && e.target.closest ? e.target.closest('.spotlight-card') : null;
    if (!card) {
      spotTargetCard = null;
      spotCachedRect = null;
      return;
    }
    if (card !== spotTargetCard || !spotCachedRect) {
      spotTargetCard = card;
      spotCachedRect = card.getBoundingClientRect();
    }
    spotClientX = e.clientX;
    spotClientY = e.clientY;
    if (!spotRaf) {
      spotRaf = requestAnimationFrame(() => {
        spotRaf = null;
        if (!spotTargetCard || !spotCachedRect) return;
        const x = spotClientX - spotCachedRect.left;
        const y = spotClientY - spotCachedRect.top;
        spotTargetCard.style.setProperty('--mx', `${x.toFixed(1)}px`);
        spotTargetCard.style.setProperty('--my', `${y.toFixed(1)}px`);
      });
    }
  }

  let heroInViewport = true;
  let heroRect = null;
  let heroLensRect = null;
  let targetPX = 0;
  let targetPY = 0;
  let currentPX = 0;
  let currentPY = 0;
  let currentScrollP = 0;
  let parallaxRafId = null;
  let parallaxLastTs = 0;
  let activeLensCleanup = null;

  function invalidateHeroRects() {
    heroRect = null;
    heroLensRect = null;
  }

  function stopHeroParallaxLoop() {
    if (parallaxRafId) {
      cancelAnimationFrame(parallaxRafId);
      parallaxRafId = null;
    }
    targetPX = 0;
    targetPY = 0;
    currentPX = 0;
    currentPY = 0;
    currentScrollP = 0;
    if (domCache.heroParallaxEl) {
      domCache.heroParallaxEl.style.transform = '';
    }
  }

  function stopPortraitLensLoop() {
    if (typeof activeLensCleanup === 'function') {
      activeLensCleanup();
      activeLensCleanup = null;
    }
  }

  function scheduleHeroParallax() {
    if (perfEngine.tier !== 'high' || isReducedMotion() || document.hidden || !heroInViewport) {
      return;
    }
    if (!domCache.heroParallaxEl) return;
    if (!parallaxRafId) {
      parallaxLastTs = performance.now();
      parallaxRafId = requestAnimationFrame(tickHeroParallax);
    }
  }

  function tickHeroParallax(ts) {
    const el = domCache.heroParallaxEl;
    if (!el || perfEngine.tier !== 'high' || isReducedMotion() || document.hidden || !heroInViewport) {
      parallaxRafId = null;
      return;
    }
    const now = ts || performance.now();
    const dt = Math.min(0.05, Math.max(0.001, (now - parallaxLastTs) / 1000));
    parallaxLastTs = now;

    const targetScrollP = Math.min(28, Math.max(0, window.scrollY * 0.04));
    const alpha = 1 - Math.exp(-9 * dt);
    currentPX += (targetPX - currentPX) * alpha;
    currentPY += (targetPY - currentPY) * alpha;
    currentScrollP += (targetScrollP - currentScrollP) * alpha;

    const totalY = currentPY + currentScrollP;
    el.style.transform = `translate3d(${currentPX.toFixed(2)}px, ${totalY.toFixed(2)}px, 0)`;

    const settled =
      Math.abs(targetPX - currentPX) < 0.04 &&
      Math.abs(targetPY - currentPY) < 0.04 &&
      Math.abs(targetScrollP - currentScrollP) < 0.04;

    if (settled) {
      currentPX = targetPX;
      currentPY = targetPY;
      currentScrollP = targetScrollP;
      el.style.transform = `translate3d(${currentPX.toFixed(2)}px, ${(currentPY + currentScrollP).toFixed(2)}px, 0)`;
      parallaxRafId = null;
    } else {
      parallaxRafId = requestAnimationFrame(tickHeroParallax);
    }
  }

  function togglePortraitAuraPinned() {
    state.portraitAuraPinned = !state.portraitAuraPinned;
    const lens = document.getElementById('hero-portrait-lens');
    const labelEl = document.getElementById('portrait-mode-label');
    const btn = lens ? lens.querySelector('[data-toggle-portrait]') : null;
    if (lens) {
      lens.classList.toggle('is-aura-toggled', state.portraitAuraPinned);
    }
    if (labelEl) {
      labelEl.textContent = state.portraitAuraPinned ? 'Chrome' : 'Studio';
    }
    if (btn) {
      btn.setAttribute('aria-pressed', String(state.portraitAuraPinned));
    }
  }

  function initHeroExperience() {
    const hero = domCache.heroSectionEl;
    const stage = domCache.heroParallaxEl;
    const portraitImg = document.getElementById('hero-portrait-img');
    const portraitAuraImg = document.getElementById('hero-portrait-aura-img');
    const portraitFallback = document.getElementById('hero-portrait-fallback');
    const portraitLens = document.getElementById('hero-portrait-lens');
    const cursorRing = document.getElementById('portrait-cursor-ring');

    const bindLoadState = (img, isPrimary) => {
      if (!img) return;
      const markLoaded = () => {
        img.classList.add('is-loaded');
        recomputeLayoutMetrics();
      };
      const markError = () => {
        img.style.display = 'none';
        if (isPrimary && portraitFallback) portraitFallback.style.display = 'flex';
      };
      if (img.complete) {
        if (img.naturalWidth > 0) markLoaded();
        else markError();
      } else {
        img.addEventListener('load', markLoaded, { once: true });
        img.addEventListener('error', markError, { once: true });
      }
    };
    bindLoadState(portraitImg, true);
    bindLoadState(portraitAuraImg, false);

    if (!hero) return;

    // Lens reveal: mouse hover on desktop, press-and-drag on touch screens
    if (portraitLens && portraitAuraImg && !isReducedMotion()) {
      portraitLens.classList.add('has-lens');
      let lensActive = false;
      let targetX = 170;
      let targetY = 210;
      let curX = 170;
      let curY = 210;
      let targetR = 0;
      let curR = 0;
      let lensRafId = null;
      let lensLastTs = 0;
      let LENS_RADIUS = 126;

      const tickLens = (ts) => {
        if (document.hidden || perfEngine.tier === 'low') {
          lensRafId = null;
          return;
        }
        const now = ts || performance.now();
        const dt = Math.min(0.05, Math.max(0.001, (now - lensLastTs) / 1000));
        lensLastTs = now;

        const posAlpha = 1 - Math.exp(-17 * dt);
        const radAlpha = 1 - Math.exp(-13 * dt);
        curX += (targetX - curX) * posAlpha;
        curY += (targetY - curY) * posAlpha;
        curR += (targetR - curR) * radAlpha;

        const r = curR < 0.5 ? 0 : curR;
        if (!state.portraitAuraPinned) {
          const maskVal =
            r > 0
              ? `radial-gradient(circle ${r.toFixed(1)}px at ${curX.toFixed(1)}px ${curY.toFixed(1)}px, #000 0%, #000 58%, rgba(0,0,0,0.45) 82%, transparent 100%)`
              : 'radial-gradient(circle 0px at 50% 50%, #000 0%, transparent 100%)';
          portraitAuraImg.style.webkitMaskImage = maskVal;
          portraitAuraImg.style.maskImage = maskVal;
        }

        if (cursorRing) {
          const showRing = lensActive && r > 4 && !state.portraitAuraPinned;
          const scale = Math.max(0.2, r / LENS_RADIUS);
          cursorRing.style.opacity = showRing ? '1' : '0';
          cursorRing.style.transform = `translate3d(${(curX - 120).toFixed(1)}px, ${(curY - 120).toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
        }

        const done = !lensActive && r === 0 && Math.abs(targetR - curR) < 0.2;
        if (done) {
          lensRafId = null;
        } else {
          lensRafId = requestAnimationFrame(tickLens);
        }
      };

      const startLens = () => {
        if (!lensRafId && perfEngine.tier !== 'low' && !document.hidden) {
          lensLastTs = performance.now();
          lensRafId = requestAnimationFrame(tickLens);
        }
      };

      const onLensEnter = (e) => {
        if (e.pointerType !== 'mouse' || perfEngine.tier === 'low') return;
        heroLensRect = portraitLens.getBoundingClientRect();
        targetX = Math.max(0, Math.min(heroLensRect.width, e.clientX - heroLensRect.left));
        targetY = Math.max(0, Math.min(heroLensRect.height, e.clientY - heroLensRect.top));
        curX = targetX;
        curY = targetY;
        lensActive = true;
        targetR = LENS_RADIUS;
        if (stage) stage.classList.add('is-hovering');
        startLens();
      };

      const onLensMove = (e) => {
        if (e.pointerType !== 'mouse' || !lensActive || perfEngine.tier === 'low') return;
        if (!heroLensRect) heroLensRect = portraitLens.getBoundingClientRect();
        targetX = Math.max(0, Math.min(heroLensRect.width, e.clientX - heroLensRect.left));
        targetY = Math.max(0, Math.min(heroLensRect.height, e.clientY - heroLensRect.top));
        startLens();
      };

      const onLensLeave = () => {
        lensActive = false;
        targetR = 0;
        if (stage) stage.classList.remove('is-hovering');
        startLens();
      };

      portraitLens.addEventListener('pointerenter', onLensEnter, { passive: true });
      portraitLens.addEventListener('pointermove', onLensMove, { passive: true });
      portraitLens.addEventListener('pointerleave', onLensLeave, { passive: true });

      // Touch: hold ~160ms or drag sideways to move the lens; vertical swipes still scroll the page.
      // A quick tap toggles the full Chrome portrait.
      const TOUCH_OFFSET_Y = 46;
      const TOUCH_HOLD_MS = 160;
      const TOUCH_HIDE_MS = 800;
      let touchTimer = null;
      let touchHideTimer = null;
      let touchStartX = 0;
      let touchStartY = 0;
      let touchDragging = false;
      let touchMoved = false;
      let lastTouch = null;

      const clampNum = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
      const setTouchTarget = (t) => {
        if (!heroLensRect) heroLensRect = portraitLens.getBoundingClientRect();
        targetX = clampNum(t.clientX - heroLensRect.left, 0, heroLensRect.width);
        targetY = clampNum(t.clientY - heroLensRect.top - TOUCH_OFFSET_Y, 0, heroLensRect.height);
      };
      const beginTouchLens = (t) => {
        clearTimeout(touchTimer);
        touchTimer = null;
        heroLensRect = portraitLens.getBoundingClientRect();
        LENS_RADIUS = clampNum(heroLensRect.width * 0.4, 70, 126);
        setTouchTarget(t);
        if (!lensActive) {
          curX = targetX;
          curY = targetY;
        }
        lensActive = true;
        touchDragging = true;
        targetR = LENS_RADIUS;
        if (stage) stage.classList.add('is-hovering');
        startLens();
      };

      portraitLens.addEventListener(
        'touchstart',
        (e) => {
          if (e.touches.length !== 1) return;
          clearTimeout(touchHideTimer);
          const t = e.touches[0];
          lastTouch = t;
          touchStartX = t.clientX;
          touchStartY = t.clientY;
          touchMoved = false;
          touchDragging = false;
          clearTimeout(touchTimer);
          if (!state.portraitAuraPinned && perfEngine.tier !== 'low') {
            touchTimer = setTimeout(() => {
              if (lastTouch) beginTouchLens(lastTouch);
            }, TOUCH_HOLD_MS);
          }
        },
        { passive: true },
      );

      portraitLens.addEventListener(
        'touchmove',
        (e) => {
          if (!e.touches.length) return;
          const t = e.touches[0];
          lastTouch = t;
          if (touchDragging) {
            if (e.cancelable) e.preventDefault();
            setTouchTarget(t);
            startLens();
            return;
          }
          const dx = t.clientX - touchStartX;
          const dy = t.clientY - touchStartY;
          if (Math.abs(dx) > 8 || Math.abs(dy) > 8) {
            touchMoved = true;
            if (Math.abs(dx) > Math.abs(dy) && !state.portraitAuraPinned && perfEngine.tier !== 'low') {
              beginTouchLens(t);
              if (e.cancelable) e.preventDefault();
            } else {
              clearTimeout(touchTimer);
              touchTimer = null;
            }
          }
        },
        { passive: false },
      );

      portraitLens.addEventListener(
        'touchend',
        () => {
          clearTimeout(touchTimer);
          touchTimer = null;
          lastTouch = null;
          if (touchDragging) {
            touchDragging = false;
            touchHideTimer = setTimeout(onLensLeave, TOUCH_HIDE_MS);
          } else if (!touchMoved) {
            togglePortraitAuraPinned();
          }
        },
        { passive: true },
      );

      portraitLens.addEventListener(
        'touchcancel',
        () => {
          clearTimeout(touchTimer);
          touchTimer = null;
          lastTouch = null;
          touchDragging = false;
          onLensLeave();
        },
        { passive: true },
      );

      activeLensCleanup = () => {
        clearTimeout(touchTimer);
        clearTimeout(touchHideTimer);
        if (lensRafId) {
          cancelAnimationFrame(lensRafId);
          lensRafId = null;
        }
      };
    } else if (portraitLens) {
      // On touch / coarse-pointer devices, tapping the portrait card toggles Studio <-> Chrome cleanly
      portraitLens.addEventListener('click', (e) => {
        if (e.target && e.target.closest && e.target.closest('[data-toggle-portrait]')) return;
        togglePortraitAuraPinned();
      });
    }

    if (stage && hasFinePointer() && perfEngine.tier === 'high' && !isReducedMotion()) {
      hero.addEventListener(
        'pointerenter',
        () => {
          heroRect = hero.getBoundingClientRect();
        },
        { passive: true },
      );
      hero.addEventListener(
        'pointermove',
        (e) => {
          if (e.pointerType !== 'mouse' || perfEngine.tier !== 'high') return;
          if (!heroRect) heroRect = hero.getBoundingClientRect();
          targetPX = ((e.clientX - heroRect.left) / Math.max(1, heroRect.width) - 0.5) * -14;
          targetPY = ((e.clientY - heroRect.top) / Math.max(1, heroRect.height) - 0.5) * -10;
          scheduleHeroParallax();
        },
        { passive: true },
      );
      hero.addEventListener(
        'pointerleave',
        () => {
          targetPX = 0;
          targetPY = 0;
          scheduleHeroParallax();
        },
        { passive: true },
      );
    }
  }

  // =========================================================================
  // 13. VIEWPORT-GATED OBSERVERS: REVEAL, COUNT-UP, CAROUSEL & CLOCK
  // =========================================================================
  function initSectionViewportObserver(scope = document) {
    const regions = scope.querySelectorAll('section[id], footer[id]');
    if (!regions.length) return;
    if (!('IntersectionObserver' in window)) {
      regions.forEach((r) => r.classList.add('is-inview'));
      return;
    }
    const obs = registerObserver(
      new IntersectionObserver(
        (entries) => {
          for (let i = 0; i < entries.length; i++) {
            const entry = entries[i];
            entry.target.classList.toggle('is-inview', entry.isIntersecting);
            if (entry.target.id === 'top') {
              heroInViewport = entry.isIntersecting;
              if (!heroInViewport && parallaxRafId) {
                cancelAnimationFrame(parallaxRafId);
                parallaxRafId = null;
              }
            }
          }
        },
        { rootMargin: '80px 0px' },
      ),
    );
    regions.forEach((r) => obs.observe(r));
  }

  function initScrollReveal(scope = document) {
    const nodes = scope.querySelectorAll('.reveal:not(.is-visible)');
    if (!nodes.length) return;
    if (!('IntersectionObserver' in window) || isReducedMotion()) {
      nodes.forEach((n) => n.classList.add('is-visible'));
      return;
    }
    const observer = registerObserver(
      new IntersectionObserver(
        (entries) => {
          for (let i = 0; i < entries.length; i++) {
            const entry = entries[i];
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          }
        },
        { threshold: 0.12, rootMargin: '0px 0px -84px 0px' },
      ),
    );
    nodes.forEach((n) => observer.observe(n));
  }

  function initCountUpMetrics(scope = document) {
    if (isReducedMotion() || perfEngine.tier === 'low') return;
    const counters = scope.querySelectorAll('[data-countup]:not(.is-counted)');
    if (!counters.length) return;

    const runCount = (el) => {
      el.classList.add('is-counted');
      const target = Number(el.getAttribute('data-countup')) || 0;
      const duration = 760;
      const startTs = performance.now();
      const tick = (now) => {
        if (document.hidden) {
          el.textContent = String(target);
          return;
        }
        const t = Math.min(1, (now - startTs) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = String(Math.round(target * eased));
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    if (!('IntersectionObserver' in window)) {
      counters.forEach(runCount);
      return;
    }
    const obs = registerObserver(
      new IntersectionObserver(
        (entries) => {
          for (let i = 0; i < entries.length; i++) {
            if (entries[i].isIntersecting) {
              runCount(entries[i].target);
              obs.unobserve(entries[i].target);
            }
          }
        },
        { threshold: 0.35 },
      ),
    );
    counters.forEach((c) => obs.observe(c));
  }

  // Achievement Carousel — strictly stops rAF when offscreen, hovered, modal open, hidden, or low-perf
  const ACH_AUTOPLAY_MS = 5600;
  let achProgressElapsed = 0;
  let achRafId = null;
  let achLastTs = 0;
  let achInViewport = false;

  function shouldRunAchAutoplay() {
    return Boolean(
      domCache.achBoxEl &&
        domCache.achFillEl &&
        achInViewport &&
        !state.achHovered &&
        state.lightboxIndex === null &&
        !document.hidden &&
        !isReducedMotion() &&
        perfEngine.tier !== 'low',
    );
  }

  function stopAchAutoplay() {
    if (achRafId) {
      cancelAnimationFrame(achRafId);
      achRafId = null;
    }
  }

  function syncAchAutoplayLoop() {
    if (shouldRunAchAutoplay()) {
      if (!achRafId) {
        achLastTs = performance.now();
        achRafId = requestAnimationFrame(tickAchAutoplay);
      }
    } else {
      stopAchAutoplay();
    }
  }

  function setAchievementSlide(nextIdx) {
    const ach = ACHIEVEMENTS[0];
    const total = ach.slides.length;
    state.achievementSlideIdx = ((nextIdx % total) + total) % total;
    achProgressElapsed = 0;

    const box = domCache.achBoxEl;
    if (!box) return;

    box.querySelectorAll('[data-ach-slide]').forEach((el) => {
      const idx = Number(el.getAttribute('data-ach-slide'));
      el.classList.toggle('is-current', idx === state.achievementSlideIdx);
    });
    box.querySelectorAll('[data-ach-dot]').forEach((dot) => {
      const idx = Number(dot.getAttribute('data-ach-dot'));
      dot.classList.toggle('is-active', idx === state.achievementSlideIdx);
    });
    const activeSlide = ach.slides[state.achievementSlideIdx] || ach.slides[0];
    const inspectBtn = document.getElementById('ach-inspect-btn');
    if (inspectBtn && activeSlide) {
      inspectBtn.setAttribute('aria-label', `Inspect ${activeSlide.caption}`);
    }
    const captionBar = document.getElementById('ach-caption-bar');
    if (captionBar && activeSlide) {
      captionBar.textContent = activeSlide.caption;
    }
    if (domCache.achFillEl) {
      domCache.achFillEl.style.transform = 'scaleX(0)';
    }
    syncAchAutoplayLoop();
  }

  function tickAchAutoplay(ts) {
    if (!shouldRunAchAutoplay()) {
      achRafId = null;
      return;
    }
    const now = ts || performance.now();
    const dt = Math.min(100, Math.max(0, now - achLastTs));
    achLastTs = now;
    achProgressElapsed += dt;

    if (achProgressElapsed >= ACH_AUTOPLAY_MS) {
      setAchievementSlide(state.achievementSlideIdx + 1);
      if (!shouldRunAchAutoplay()) {
        achRafId = null;
        return;
      }
    } else if (domCache.achFillEl) {
      domCache.achFillEl.style.transform = `scaleX(${(achProgressElapsed / ACH_AUTOPLAY_MS).toFixed(4)})`;
    }
    achRafId = requestAnimationFrame(tickAchAutoplay);
  }

  function initAchievementCarousel() {
    stopAchAutoplay();
    achProgressElapsed = 0;
    achInViewport = false;
    state.achHovered = false;

    const box = domCache.achBoxEl;
    if (!box) return;

    const pause = () => {
      state.achHovered = true;
      stopAchAutoplay();
    };
    const resume = () => {
      state.achHovered = false;
      syncAchAutoplayLoop();
    };

    box.addEventListener('mouseenter', pause, { passive: true });
    box.addEventListener('mouseleave', resume, { passive: true });
    box.addEventListener('focusin', pause);
    box.addEventListener('focusout', resume);

    let touchStartX = 0;
    let touchStartY = 0;
    box.addEventListener(
      'touchstart',
      (e) => {
        if (!e.touches.length) return;
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
      },
      { passive: true },
    );
    box.addEventListener(
      'touchend',
      (e) => {
        if (!e.changedTouches.length) return;
        const dx = e.changedTouches[0].clientX - touchStartX;
        const dy = e.changedTouches[0].clientY - touchStartY;
        if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy)) {
          setAchievementSlide(state.achievementSlideIdx + (dx < 0 ? 1 : -1));
        }
      },
      { passive: true },
    );

    if ('IntersectionObserver' in window) {
      const obs = registerObserver(
        new IntersectionObserver(
          (entries) => {
            for (let i = 0; i < entries.length; i++) {
              achInViewport = entries[i].isIntersecting;
            }
            syncAchAutoplayLoop();
          },
          { threshold: 0.25 },
        ),
      );
      obs.observe(box);
    } else {
      achInViewport = true;
      syncAchAutoplayLoop();
    }
  }

  // Cached Intl formatter + viewport-gated footer clock
  const ICT_TIME_FORMATTER = (() => {
    try {
      return new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Ho_Chi_Minh',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      });
    } catch {
      return null;
    }
  })();

  let clockIntervalId = null;
  let footerInViewport = false;

  function updateLocalClock() {
    const el = domCache.clockEl;
    if (!el) return;
    const now = new Date();
    if (ICT_TIME_FORMATTER) {
      el.textContent = `${ICT_TIME_FORMATTER.format(now)} ICT`;
    } else {
      el.textContent = `${now.toTimeString().slice(0, 8)} ICT`;
    }
  }

  function stopLocalClock() {
    if (clockIntervalId) {
      clearInterval(clockIntervalId);
      clockIntervalId = null;
    }
  }

  function syncLocalClockLoop() {
    if (domCache.clockEl && footerInViewport && !document.hidden) {
      updateLocalClock();
      if (!clockIntervalId) {
        clockIntervalId = setInterval(updateLocalClock, 1000);
      }
    } else {
      stopLocalClock();
    }
  }

  function initLocalClock() {
    stopLocalClock();
    footerInViewport = false;
    if (!domCache.clockEl) return;
    updateLocalClock();

    const footer = document.getElementById('contact');
    if (footer && 'IntersectionObserver' in window) {
      const obs = registerObserver(
        new IntersectionObserver(
          (entries) => {
            for (let i = 0; i < entries.length; i++) {
              footerInViewport = entries[i].isIntersecting;
            }
            syncLocalClockLoop();
          },
          { rootMargin: '120px 0px' },
        ),
      );
      obs.observe(footer);
    } else {
      footerInViewport = true;
      syncLocalClockLoop();
    }
  }

  // =========================================================================
  // 14. ROUTING, PROJECT FILTER, MOBILE MENU & ACCESSIBLE LIGHTBOX
  // =========================================================================
  function setMobileMenuOpen(open) {
    const toggle = domCache.mobileToggleEl;
    const drop = domCache.mobileDropEl;
    if (!toggle || !drop) {
      state.mobileMenuOpen = false;
      return;
    }
    clearTimeout(mobileCloseTimer);
    state.mobileMenuOpen = open;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.innerHTML = open ? ICONS.close : ICONS.menu;

    if (open) {
      drop.hidden = false;
      requestAnimationFrame(() => {
        drop.classList.add('is-open');
      });
      if (domCache.headerEl) {
        layoutCache.headerHidden = false;
        domCache.headerEl.classList.remove('is-hidden');
      }
    } else {
      drop.classList.remove('is-open');
      mobileCloseTimer = setTimeout(() => {
        if (!state.mobileMenuOpen && drop) drop.hidden = true;
      }, 250);
    }
  }

  function setRouteSlug(slug, restoreHomeScroll = false) {
    const validSlug = slug && PROJECTS.some((p) => p.slug === slug) ? slug : null;
    if (validSlug === state.activeSlug && !restoreHomeScroll) return;

    clearTimeout(routeTransitionTimer);
    if (state.mobileMenuOpen) setMobileMenuOpen(false);
    if (state.lightboxIndex !== null) {
      state.lightboxIndex = null;
      document.body.classList.remove('is-modal-open');
    }

    if (validSlug && !state.activeSlug) {
      state.savedHomeScrollY = window.scrollY;
    } else if (!validSlug && !restoreHomeScroll) {
      state.savedHomeScrollY = 0;
    }

    const root = domCache.appEl || document.getElementById('app');

    const commit = () => {
      routeTransitionTimer = null;
      state.activeSlug = validSlug;
      const targetHash = validSlug ? `#/project/${encodeURIComponent(validSlug)}` : '';
      if (targetHash) {
        if (window.location.hash !== targetHash) {
          window.history.pushState({ slug: validSlug }, '', targetHash);
        }
      } else if (window.location.hash.startsWith('#/project/')) {
        window.history.pushState(
          { slug: null },
          '',
          window.location.pathname + window.location.search,
        );
      }

      renderApp();
      const destinationY = !validSlug && restoreHomeScroll ? state.savedHomeScrollY : 0;
      setImmediateScroll(destinationY);
      requestAnimationFrame(() => {
        if (root) root.classList.remove('is-route-leaving');
      });
    };

    if (!root || isReducedMotion() || perfEngine.tier === 'low') {
      commit();
      return;
    }
    root.classList.add('is-route-leaving');
    routeTransitionTimer = setTimeout(commit, 150);
  }

  function applyProjectFilter(filterId) {
    if (!filterId || state.projectFilter === filterId) return;
    state.projectFilter = filterId;
    clearTimeout(filterSwitchTimer);

    const bar = domCache.filterBarEl;
    if (bar) {
      bar.querySelectorAll('[data-filter]').forEach((btn) => {
        const active = btn.getAttribute('data-filter') === filterId;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      });
    }
    updateFilterActivePill();

    const grid = domCache.projectsGridEl;
    if (!grid) return;
    const filtered =
      filterId === 'all'
        ? PROJECTS
        : PROJECTS.filter((item) => item.filterGroup === filterId);

    const applyNewCards = () => {
      grid.innerHTML = renderProjectCardsMarkup(filtered);
      bindPosterFallbacks(grid);
      recomputeLayoutMetrics();
    };

    if (isReducedMotion() || perfEngine.tier === 'low') {
      applyNewCards();
      grid.querySelectorAll('.reveal').forEach((n) => n.classList.add('is-visible'));
      return;
    }

    grid.classList.add('is-switching');
    filterSwitchTimer = setTimeout(() => {
      applyNewCards();
      requestAnimationFrame(() => {
        grid.classList.remove('is-switching');
        grid.querySelectorAll('.reveal').forEach((n) => n.classList.add('is-visible'));
      });
    }, 130);
  }

  // Lightbox with focus trap & body scroll lock
  let lightboxClosing = false;
  let lightboxCloseTimer = null;

  function openLightbox(items, startIndex, triggerEl) {
    clearTimeout(lightboxCloseTimer);
    lightboxClosing = false;
    state.lastFocusedEl = triggerEl || document.activeElement;
    state.lightboxItems = items;
    state.lightboxIndex = startIndex;
    document.body.classList.add('is-modal-open');
    stopAchAutoplay();
    renderModalsOnly();
  }

  function closeLightboxAnimated() {
    if (lightboxClosing || state.lightboxIndex === null) return;
    lightboxClosing = true;
    clearTimeout(lightboxCloseTimer);

    const lbModal = document.getElementById('lightbox-modal');
    const finishClose = () => {
      lightboxClosing = false;
      state.lightboxIndex = null;
      document.body.classList.remove('is-modal-open');
      renderModalsOnly();
      syncAchAutoplayLoop();
      if (state.lastFocusedEl && typeof state.lastFocusedEl.focus === 'function') {
        state.lastFocusedEl.focus({ preventScroll: true });
      }
      state.lastFocusedEl = null;
    };

    if (!lbModal || isReducedMotion() || perfEngine.tier === 'low') {
      finishClose();
      return;
    }
    lbModal.classList.remove('is-open');
    lightboxCloseTimer = setTimeout(finishClose, 220);
  }

  function stepLightbox(dir) {
    const len = state.lightboxItems.length;
    if (len <= 1 || state.lightboxIndex === null) return;
    state.lightboxIndex = (state.lightboxIndex + dir + len) % len;
    if (!updateLightboxSlideInPlace()) {
      renderModalsOnly();
    }
  }

  function updateLightboxSlideInPlace() {
    const lbModal = document.getElementById('lightbox-modal');
    const item = state.lightboxIndex !== null ? state.lightboxItems[state.lightboxIndex] : null;
    if (!lbModal || !item) return false;
    const total = state.lightboxItems.length;
    lbModal.setAttribute('aria-label', item.title);
    const kickerEl = document.getElementById('lightbox-kicker');
    const titleEl = document.getElementById('lightbox-title');
    const mediaEl = document.getElementById('lightbox-media');
    const counterEl = document.getElementById('lightbox-counter');
    if (kickerEl) kickerEl.textContent = item.subtitle || `Item ${state.lightboxIndex + 1} of ${total}`;
    if (titleEl) titleEl.textContent = item.title;
    if (mediaEl) {
      mediaEl.style.opacity = '0';
      mediaEl.innerHTML = renderPosterHtml(
        item.posterKind || 'image',
        item.image,
        item.alt || item.title,
        item.title,
      );
      bindPosterFallbacks(mediaEl);
      requestAnimationFrame(() => {
        mediaEl.style.opacity = '1';
      });
    }
    if (counterEl) counterEl.textContent = `${state.lightboxIndex + 1} / ${total}`;
    return true;
  }

  function bindModalInteractions() {
    const lbModal = document.getElementById('lightbox-modal');
    if (!lbModal || lbModal.hidden) return;

    bindPosterFallbacks(lbModal);
    requestAnimationFrame(() => {
      lbModal.classList.add('is-open');
      const closeBtn = document.getElementById('lightbox-close-btn');
      if (closeBtn) closeBtn.focus({ preventScroll: true });
    });

    let lbTouchX = 0;
    lbModal.addEventListener(
      'touchstart',
      (e) => {
        if (e.touches.length) lbTouchX = e.touches[0].clientX;
      },
      { passive: true },
    );
    lbModal.addEventListener(
      'touchend',
      (e) => {
        if (!e.changedTouches.length) return;
        const dx = e.changedTouches[0].clientX - lbTouchX;
        if (Math.abs(dx) > 45) stepLightbox(dx < 0 ? 1 : -1);
      },
      { passive: true },
    );
  }

  function renderModalsOnly() {
    const modalHost = document.getElementById('modal-host');
    if (!modalHost) return;
    modalHost.innerHTML = renderLightbox();
    bindModalInteractions();
  }

  function bindPosterFallbacks(scope = document) {
    scope.querySelectorAll('img[data-poster-img]').forEach((img) => {
      img.addEventListener(
        'error',
        () => {
          img.style.display = 'none';
          if (img.nextElementSibling) img.nextElementSibling.style.display = 'flex';
        },
        { once: true },
      );
    });
  }

  async function copyTextToClipboard(val) {
    if (!val) return;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(val);
      } else {
        const ta = document.createElement('textarea');
        ta.value = val;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
      }
      showToast(`Copied ${val} to clipboard`);
    } catch {
      showToast(`Email: ${val}`);
    }
  }

  function bindViewScopedInteractions() {
    refreshDomAndLayoutCache();
    bindPosterFallbacks(domCache.appEl || document);
    onScrollVisualUpdate();
    initSectionViewportObserver(domCache.appEl || document);
    initScrollReveal(domCache.appEl || document);
    initCountUpMetrics(domCache.appEl || document);
    initHeroExperience();
    initAchievementCarousel();
    initLocalClock();

    const navList = domCache.navListEl;
    if (navList) {
      domCache.navLinks.forEach((link) => {
        link.addEventListener(
          'mouseenter',
          () => {
            state.hoveredNavId = link.getAttribute('data-nav-sec');
            updateNavActivePill();
          },
          { passive: true },
        );
      });
      navList.addEventListener(
        'mouseleave',
        () => {
          state.hoveredNavId = null;
          updateNavActivePill();
        },
        { passive: true },
      );
    }

    requestAnimationFrame(() => {
      updateNavActivePill();
      updateFilterActivePill();
    });
  }

  function renderApp() {
    cleanupViewResources();
    const root = document.getElementById('app');
    if (!root) return;

    state.activeSection = '';
    state.hoveredNavId = null;
    state.mobileMenuOpen = false;

    const activeProject = state.activeSlug
      ? PROJECTS.find((p) => p.slug === state.activeSlug)
      : null;

    if (state.activeSlug && !activeProject) {
      state.activeSlug = null;
      if (window.location.hash.startsWith('#/project/')) {
        window.history.replaceState(
          { slug: null },
          '',
          window.location.pathname + window.location.search,
        );
      }
    }

    root.innerHTML = `
      ${activeProject ? renderProjectDetail(activeProject) : renderHome()}
      <div id="modal-host">${renderLightbox()}</div>
    `;
    bindViewScopedInteractions();
    bindModalInteractions();
  }

  // =========================================================================
  // 15. PERSISTENT GLOBAL DELEGATED LISTENERS (BOUND ONCE, ZERO DUPLICATION)
  // =========================================================================
  document.addEventListener('click', (e) => {
    const target = e.target;
    if (!target || typeof target.closest !== 'function') return;

    // Close mobile dropdown when clicking outside header
    if (state.mobileMenuOpen && domCache.headerEl && !domCache.headerEl.contains(target)) {
      setMobileMenuOpen(false);
    }

    // Lightbox backdrop / buttons
    const lbModal = document.getElementById('lightbox-modal');
    if (lbModal && !lbModal.hidden) {
      if (target === lbModal || target.closest('[data-lb-close]')) {
        closeLightboxAnimated();
        return;
      }
      const lbStepBtn = target.closest('[data-lb-step]');
      if (lbStepBtn) {
        stepLightbox(Number(lbStepBtn.getAttribute('data-lb-step')) || 1);
        return;
      }
    }

    // Theme toggle
    if (target.closest('[data-theme-toggle]')) {
      applyTheme(state.theme === 'dark' ? 'light' : 'dark', true);
      return;
    }

    // Mobile menu toggle
    if (target.closest('#mobile-menu-toggle')) {
      setMobileMenuOpen(!state.mobileMenuOpen);
      return;
    }

    // Portrait mode button
    if (target.closest('[data-toggle-portrait]')) {
      e.stopPropagation();
      togglePortraitAuraPinned();
      return;
    }

    // Copy to clipboard
    const copyBtn = target.closest('[data-copy-text]');
    if (copyBtn) {
      copyTextToClipboard(copyBtn.getAttribute('data-copy-text') || '');
      return;
    }

    // Project filter tab
    const filterBtn = target.closest('[data-filter]');
    if (filterBtn) {
      applyProjectFilter(filterBtn.getAttribute('data-filter'));
      return;
    }

    // Open project case study
    const openProjBtn = target.closest('[data-open-project]');
    if (openProjBtn) {
      setRouteSlug(openProjBtn.getAttribute('data-open-project'));
      return;
    }

    // Back from project detail
    if (target.closest('[data-back-restore]')) {
      setRouteSlug(null, true);
      return;
    }
    if (target.closest('[data-back-home]')) {
      setRouteSlug(null, false);
      return;
    }

    // Achievement carousel controls
    const achStepBtn = target.closest('[data-ach-step]');
    if (achStepBtn) {
      setAchievementSlide(state.achievementSlideIdx + Number(achStepBtn.getAttribute('data-ach-step')));
      return;
    }
    const achDotBtn = target.closest('[data-ach-dot]');
    if (achDotBtn) {
      setAchievementSlide(Number(achDotBtn.getAttribute('data-ach-dot')));
      return;
    }
    const achInspectBtn = target.closest('[data-ach-inspect]');
    if (achInspectBtn) {
      const items = ACHIEVEMENTS[0].slides.map((s) => ({
        title: ACHIEVEMENTS[0].titleAccent,
        subtitle: s.caption,
        image: s.image,
        posterKind: s.posterKind,
        alt: s.alt,
      }));
      openLightbox(items, state.achievementSlideIdx, achInspectBtn);
      return;
    }

    // Retail / Lab poster lightbox
    const retailPosterBtn = target.closest('[data-retail-poster]');
    if (retailPosterBtn) {
      const items = RETAIL_VENTURE.posters.map((p) => ({
        title: p.title,
        subtitle: p.subtitle,
        posterKind: p.posterKind,
        alt: p.title,
      }));
      openLightbox(items, Number(retailPosterBtn.getAttribute('data-retail-poster')) || 0, retailPosterBtn);
      return;
    }

    // In-page hash anchor smooth scroll
    const anchor = target.closest('a[href^="#"]');
    if (anchor) {
      const href = anchor.getAttribute('href');
      if (state.mobileMenuOpen) setMobileMenuOpen(false);
      if (!href || href === '#' || href.startsWith('#/')) return;
      const destEl = href === '#top' ? document.body : document.querySelector(href);
      if (destEl) {
        e.preventDefault();
        const offset = href === '#top' ? 0 : 76;
        const top = href === '#top' ? 0 : destEl.getBoundingClientRect().top + window.scrollY - offset;
        animateScrollTo(top);
      }
    }
  });

  document.addEventListener('pointermove', handleGlobalPointerMove, { passive: true });

  window.addEventListener(
    'scroll',
    () => {
      if (!smoothRafId) {
        smoothCurrentY = window.scrollY;
        smoothTargetY = window.scrollY;
        requestScrollVisualUpdate();
      }
    },
    { passive: true },
  );

  // Silky momentum scroll for notched mouse wheels, native OS inertia for touchpads & touchscreens
  window.addEventListener('wheel', handleSmoothMouseWheel, { passive: false });
  window.addEventListener('touchstart', cancelAnchorScroll, { passive: true });

  window.addEventListener(
    'resize',
    () => {
      if (resizeRafId) cancelAnimationFrame(resizeRafId);
      resizeRafId = requestAnimationFrame(() => {
        resizeRafId = null;
        if (state.mobileMenuOpen && window.innerWidth >= 820) {
          setMobileMenuOpen(false);
        }
        recomputeLayoutMetrics();
        updateNavActivePill();
        updateFilterActivePill();
        updateScrollProgress(window.scrollY);
      });
    },
    { passive: true },
  );

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      document.documentElement.setAttribute('data-tab-hidden', 'true');
      cancelAnchorScroll();
      stopAchAutoplay();
      stopHeroParallaxLoop();
      stopLocalClock();
    } else {
      document.documentElement.removeAttribute('data-tab-hidden');
      syncLocalClockLoop();
      syncAchAutoplayLoop();
    }
  });

  window.addEventListener('popstate', () => {
    const nextSlug = parseSlugFromLocation();
    const returningHome = Boolean(state.activeSlug && !nextSlug);
    if (state.lightboxIndex !== null) {
      state.lightboxIndex = null;
      document.body.classList.remove('is-modal-open');
    }
    state.activeSlug = nextSlug;
    renderApp();
    setImmediateScroll(returningHome ? state.savedHomeScrollY : 0);
  });

  window.addEventListener('hashchange', () => {
    const nextSlug = parseSlugFromLocation();
    if (nextSlug !== state.activeSlug) {
      const returningHome = Boolean(state.activeSlug && !nextSlug);
      if (state.lightboxIndex !== null) {
        state.lightboxIndex = null;
        document.body.classList.remove('is-modal-open');
      }
      state.activeSlug = nextSlug;
      renderApp();
      setImmediateScroll(returningHome ? state.savedHomeScrollY : 0);
    }
  });

  window.addEventListener('keydown', (e) => {
    if (state.lightboxIndex !== null) {
      const lbModal = document.getElementById('lightbox-modal');
      if (e.key === 'Escape') {
        e.preventDefault();
        closeLightboxAnimated();
        return;
      }
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        stepLightbox(1);
        return;
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        stepLightbox(-1);
        return;
      }
      if (e.key === 'Tab' && lbModal && !lbModal.hidden) {
        const focusables = Array.from(
          lbModal.querySelectorAll('button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'),
        );
        if (focusables.length) {
          const first = focusables[0];
          const last = focusables[focusables.length - 1];
          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      }
      return;
    }

    if (state.mobileMenuOpen && e.key === 'Escape') {
      setMobileMenuOpen(false);
      if (domCache.mobileToggleEl) domCache.mobileToggleEl.focus();
    }
  });

  if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
  }

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      recomputeLayoutMetrics();
      updateNavActivePill();
      updateFilterActivePill();
    });
  }

  window.addEventListener('load', () => {
    if (!state.activeSlug) {
      setImmediateScroll(0);
    } else {
      recomputeLayoutMetrics();
    }
    updateNavActivePill();
    updateFilterActivePill();
    runStartupFrameProbe();
  });

  renderApp();
  if (!state.activeSlug) {
    setImmediateScroll(0);
  }
})();
