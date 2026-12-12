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
    contactHeadlineTop: "Contact",
    contactHeadlineBottom: 'Me.',
    contactSubline: "Open to tech collaborations, KHKT projects, and cool software/IoT ideas.",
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
      posterKind: 'lyra',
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
      posterKind: 'phoneintel',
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
      posterKind: 'lyra',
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

  // =========================================================================
  // 6. TIỆN ÍCH & HÀM XỬ LÝ LOGIC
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
    swap: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" style="width:16px;height:16px;flex-shrink:0" aria-hidden="true"><path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/></svg>',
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
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:16px;height:16px" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>',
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
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:16px;height:16px;color:var(--accent-teal);flex-shrink:0;margin-top:2px" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>',
    copy:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:13px;height:13px;flex-shrink:0" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>',
    zoom:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:12px;height:12px;flex-shrink:0" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/><path d="M11 8v6"/><path d="M8 11h6"/></svg>',
    sun:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>',
    moon:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>',
  };

  function esc(value) {
    return String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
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

  let toastTimer = null;
  function showToast(message) {
    const host = document.getElementById('toast-host');
    if (!host) return;
    clearTimeout(toastTimer);
    host.innerHTML = `
      <div class="toast-pill" id="active-toast">
        <span class="toast-pill-icon" aria-hidden="true">${ICONS.check}</span>
        <span>${esc(message)}</span>
      </div>
    `;
    const pill = document.getElementById('active-toast');
    if (pill) {
      void pill.offsetWidth;
      pill.classList.add('is-shown');
    }
    toastTimer = setTimeout(() => {
      const current = document.getElementById('active-toast');
      if (current) {
        current.classList.remove('is-shown');
        setTimeout(() => {
          if (host.contains(current)) host.innerHTML = '';
        }, 340);
      }
    }, 2600);
  }

  function generateTopoContours(cx, cy, rings = 7, baseRadius = 56, step = 48, seedOffset = 0) {
    const paths = [];
    const pointsCount = 48;
    for (let rIdx = 0; rIdx < rings; rIdx++) {
      const r0 = baseRadius + rIdx * step;
      const pts = [];
      for (let i = 0; i < pointsCount; i++) {
        const theta = (i / pointsCount) * Math.PI * 2;
        const h1 = Math.sin(theta * 2 + rIdx * 0.45 + seedOffset) * (14 + rIdx * 4.5);
        const h2 = Math.cos(theta * 3 - rIdx * 0.3 + seedOffset * 0.7) * (9 + rIdx * 2.5);
        const h3 = Math.sin(theta * 5 + rIdx * 0.2) * 4;
        const radius = r0 + h1 + h2 + h3;
        const x = Number((cx + Math.cos(theta) * radius * 1.18).toFixed(1));
        const y = Number((cy + Math.sin(theta) * radius * 0.88).toFixed(1));
        pts.push(`${i === 0 ? 'M' : 'L'}${x} ${y}`);
      }
      paths.push(pts.join(' ') + ' Z');
    }
    return paths;
  }

  function renderTopoSvg(dark = false, seed = 0) {
    const stroke = dark ? 'rgba(238, 243, 244, 0.07)' : 'var(--topo-stroke)';
    const allPaths = [
      ...generateTopoContours(240, 260, 7, 54, 48, seed),
      ...generateTopoContours(1180, 190, 7, 44, 46, seed + 1.8),
      ...generateTopoContours(760, 620, 5, 65, 52, seed + 3.1),
    ];
    return `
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
  }

  function buildSparklineData(values, width = 180, height = 32) {
    if (values.length < 2) {
      return {
        line: `M0 ${height / 2} L${width} ${height / 2}`,
        area: `M0 ${height} L0 ${height / 2} L${width} ${height / 2} L${width} ${height} Z`,
        endX: width,
        endY: height / 2,
      };
    }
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
  }

  function bracketCorners() {
    return `
      <span class="bracket-corner bracket-tl" aria-hidden="true"></span>
      <span class="bracket-corner bracket-tr" aria-hidden="true"></span>
      <span class="bracket-corner bracket-bl" aria-hidden="true"></span>
      <span class="bracket-corner bracket-br" aria-hidden="true"></span>
    `;
  }

  function renderPosterHtml(kind, image, alt, title) {
    if (kind === 'image' && image) {
      return `<img src="${esc(image)}" alt="${esc(alt)}" loading="lazy" decoding="async" class="poster-cover" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'" />
        <div style="display:none;width:100%;height:100%;background:linear-gradient(135deg,#0b1026,#0a7a8c);color:#fff;align-items:center;justify-content:center;padding:24px;text-align:center;" class="font-display">
          <span style="font-size:26px;font-weight:800;text-transform:uppercase">${esc(title)}</span>
        </div>`;
    }

    switch (kind) {
      case 'lyra':
        return `
          <div class="poster-card" style="background:linear-gradient(135deg,#070b1a,#131b3a 52%,#0a7a8c);color:#fff;">
            <div style="display:flex;justify-content:space-between;align-items:center;font-size:10px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;opacity:0.9;">
              <span style="color:#ffd43b;">LYRA · HYBRID PWA</span>
              <span style="border:1px solid rgba(255,255,255,0.22);padding:2px 8px;">SYNCED LYRICS</span>
            </div>
            <div style="display:grid;grid-template-columns:1.1fr 0.9fr;gap:14px;align-items:center;">
              <div>
                <div class="font-display" style="font-size:26px;line-height:0.92;font-weight:800;text-transform:uppercase;">LYRA<br/>Music Player</div>
                <p style="margin-top:8px;font-size:11px;color:#b8d4e3;">SoundCloud streams, direct MP3 remixes &amp; live LRCLIB lyrics.</p>
              </div>
              <div style="border-radius:10px;border:1px solid rgba(255,255,255,0.16);background:rgba(8,13,31,0.82);padding:10px;font-family:var(--mono);font-size:9.5px;">
                <div style="color:#ffd43b;font-weight:700;">NOW PLAYING</div>
                <div style="margin-top:4px;color:#fff;font-size:10px;">nu-hong-mong-manh.mp3</div>
                <div style="margin-top:8px;height:4px;border-radius:99px;background:rgba(255,255,255,0.15);"><div style="height:100%;width:68%;border-radius:99px;background:#26cbe3;"></div></div>
                <div style="margin-top:8px;color:#7ee8fa;">♪ Synced lyrics ready</div>
              </div>
            </div>
            <div style="display:flex;justify-content:space-between;border-top:1px solid rgba(255,255,255,0.12);padding-top:8px;font-size:10px;color:#b8d4e3;">
              <span>React · TypeScript · Vite</span><span>lyra-music-0402.web.app</span>
            </div>
          </div>`;
      case 'pillbox':
      case 'ach-pillbox':
        return `
          <div class="poster-card" style="background:#071929;color:#a5f3fc;font-family:var(--mono);">
            <div style="display:flex;justify-content:space-between;font-size:10px;font-weight:700;letter-spacing:0.08em;">
              <span>ESP32-S3 N16R8 · KHKT</span><span style="color:#ffd43b;">4G A7680C</span>
            </div>
            <div style="display:flex;align-items:center;justify-content:space-between;gap:14px;">
              <div>
                <div class="font-display" style="font-size:25px;line-height:0.94;font-weight:800;color:#fff;text-transform:uppercase;">Hộp Thuốc<br/>Thông Minh</div>
                <p style="margin-top:8px;font-size:11px;color:#67e8f9;">DS3231 RTC · ST7735 TFT · MAX30102 · Dual Servo · 5V 3A UPS</p>
              </div>
              <svg viewBox="0 0 100 100" style="width:88px;height:88px;flex-shrink:0;" fill="none">
                <rect x="16" y="18" width="68" height="64" rx="8" stroke="#22d3ee" stroke-width="2.2" />
                <line x1="50" y1="18" x2="50" y2="82" stroke="#22d3ee" stroke-width="1.5" stroke-dasharray="4 3" />
                <circle cx="33" cy="50" r="9" stroke="#ffd43b" stroke-width="2" />
                <circle cx="67" cy="50" r="9" stroke="#34d399" stroke-width="2" />
                <path d="M28 12h44" stroke="#ffd43b" stroke-width="2.5" stroke-linecap="round" />
              </svg>
            </div>
            <div style="display:flex;justify-content:space-between;font-size:10px;color:#22d3ee;opacity:0.9;">
              <span>VOICE REMINDER + DTMF</span><span>FIREBASE + AI SCAN</span>
            </div>
          </div>`;
      case 'ach-4g':
        return `
          <div class="poster-card" style="background:linear-gradient(135deg,#0b1026,#0f2b46,#0a7a8c);color:#fff;">
            <div style="font-size:10px;font-weight:700;letter-spacing:0.08em;color:#ffd43b;text-transform:uppercase;">A7680C 4G Cellular Module</div>
            <div>
              <div class="font-display" style="font-size:28px;line-height:0.94;font-weight:800;text-transform:uppercase;">Automated Voice<br/>&amp; DTMF Confirm</div>
              <p style="margin-top:10px;font-size:12px;color:#d0e7ee;">Places real cellular reminder calls when it is time for medication and logs patient keypress confirmation.</p>
            </div>
            <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;border-top:1px solid rgba(255,255,255,0.16);padding-top:12px;font-size:11px;">
              <div><div style="color:#ffd43b;font-weight:700;">DS3231</div><div style="opacity:0.75;">Precision RTC</div></div>
              <div><div style="color:#ffd43b;font-weight:700;">Dual Servo</div><div style="opacity:0.75;">Auto Dispense</div></div>
              <div><div style="color:#ffd43b;font-weight:700;">5V 3A UPS</div><div style="opacity:0.75;">Power Backup</div></div>
            </div>
          </div>`;
      case 'ach-dashboard':
        return `
          <div class="poster-card" style="background:#0b1026;color:#fff;">
            <div style="display:flex;justify-content:space-between;font-size:10px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;">
              <span style="color:#38bdf8;">HopThuocTuDong Cloud</span><span style="color:#ffd43b;">Firebase Hosting</span>
            </div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:12px 0;">
              <div style="border:1px solid rgba(255,255,255,0.14);border-radius:8px;padding:10px;background:rgba(255,255,255,0.05);">
                <div style="font-size:9px;color:#94a3b8;">MAX30102 VITALS</div>
                <div class="font-display" style="font-size:20px;font-weight:800;color:#34d399;margin-top:4px;">98% SpO2</div>
              </div>
              <div style="border:1px solid rgba(255,255,255,0.14);border-radius:8px;padding:10px;background:rgba(255,255,255,0.05);">
                <div style="font-size:9px;color:#94a3b8;">AI PRESCRIPTION</div>
                <div class="font-display" style="font-size:20px;font-weight:800;color:#ffd43b;margin-top:4px;">Auto Parse</div>
              </div>
            </div>
            <div style="font-size:11px;color:#a9b3d1;">Real-time dose schedule sync between caregivers and ESP32-S3 hardware.</div>
          </div>`;
      case 'phoneintel':
        return `
          <div class="poster-card" style="background:#080d1a;color:#34d399;font-family:var(--mono);">
            <div style="display:flex;justify-content:space-between;border-bottom:1px solid rgba(52,211,153,0.2);padding-bottom:8px;font-size:10px;color:#a7f3d0;">
              <span>@PhoneIntelxBot — aiogram</span><span style="color:#ffd43b;">PYTHON</span>
            </div>
            <div style="font-size:11px;line-height:1.6;">
              <div style="color:#fff;">/lookup +84 9xx xxx xxx</div>
              <div>[OK] Format valid · E.164 normalized</div>
              <div>[OK] Region: Vietnam · Carrier parsed</div>
              <div style="color:#ffd43b;">&gt; OSINT report dispatched in 0.24s</div>
            </div>
            <div style="font-size:10px;color:#6ee7b7;opacity:0.85;">ASYNC TELEGRAM BOT · PHONE INTELLIGENCE</div>
          </div>`;
      case 'cachyos':
        return `
          <div class="poster-card" style="background:linear-gradient(135deg,#07131e,#0e2438 55%,#0f766e);color:#fff;font-family:var(--mono);">
            <div style="display:flex;justify-content:space-between;font-size:10px;font-weight:700;letter-spacing:0.08em;">
              <span style="color:#5eead4;">CACHYOS · ARCH LINUX</span><span style="color:#ffd43b;">WAYLAND</span>
            </div>
            <div>
              <div class="font-display" style="font-size:25px;line-height:0.94;font-weight:800;text-transform:uppercase;">Hyprland &amp; Niri<br/>Desktop Rice</div>
              <div style="margin-top:10px;font-size:10.5px;color:#cbd5e1;line-height:1.5;">
                <div>$ wall-kuroha &nbsp;&nbsp;# mpvpaper systemd</div>
                <div>$ shell: fish · term: foot · fm: dolphin</div>
              </div>
            </div>
            <div style="font-size:10px;color:#99f6e4;">INTEL I5-6200U · FCITX5 · RUSTDESK</div>
          </div>`;
      case 'cinema':
        return `
          <div class="poster-card" style="background:linear-gradient(145deg,#1c1208,#451a03 55%,#b45309);color:#fff;">
            <div style="display:flex;justify-content:space-between;font-size:10px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;">
              <span style="color:#fde68a;">TRIBUTE DOCUMENTARY</span><span>NOV 2026</span>
            </div>
            <div>
              <div class="font-display" style="font-size:28px;line-height:0.92;font-weight:800;text-transform:uppercase;">NGƯỜI GIEO NẮNG</div>
              <p style="margin-top:8px;font-size:11.5px;color:#fef3c7;">Honoring teachers at Trường THPT Thống Nhất B through cinematic AI storytelling.</p>
            </div>
            <div style="display:flex;justify-content:space-between;border-top:1px solid rgba(255,255,255,0.2);padding-top:8px;font-size:10px;color:#fde68a;">
              <span>AI VIDEO DIRECTION</span><span>THPT THỐNG NHẤT B</span>
            </div>
          </div>`;
      case 'lab-1':
        return `
          <div class="poster-card" style="background:linear-gradient(155deg,#07131e,#0f2d3f);color:#fff;">
            <div><div style="font-size:9px;font-weight:700;letter-spacing:0.1em;color:#5eead4;text-transform:uppercase;">WAYLAND COMPOSITORS</div><div class="font-display" style="margin-top:4px;font-size:19px;font-weight:800;">HYPRLAND / NIRI</div></div>
            <div style="font-family:var(--mono);font-size:10px;color:#cbd5e1;border:1px solid rgba(94,234,212,0.28);padding:10px;border-radius:6px;background:rgba(0,0,0,0.25);">OS: CachyOS<br/>WM: Hyprland<br/>Alt: Niri</div>
            <div style="display:flex;justify-content:space-between;border-top:1px solid rgba(255,255,255,0.14);padding-top:8px;font-size:10px;font-weight:700;"><span>Fish + foot</span><span style="color:#ffd43b;">ARCH</span></div>
          </div>`;
      case 'lab-2':
        return `
          <div class="poster-card" style="background:linear-gradient(155deg,#0b1026,#1e1b4b);color:#fff;">
            <div><div style="font-size:9px;font-weight:700;letter-spacing:0.1em;color:#ffd43b;text-transform:uppercase;">LIVE WALLPAPERS</div><div class="font-display" style="margin-top:4px;font-size:19px;font-weight:800;">MPVPAPER</div></div>
            <div style="font-family:var(--mono);font-size:9.5px;color:#a5b4fc;line-height:1.5;">• kuroha_1080.mp4<br/>• japanese_aesthetic.mp4<br/>• systemd --user</div>
            <div style="display:flex;justify-content:space-between;border-top:1px solid rgba(255,255,255,0.14);padding-top:8px;font-size:10px;font-weight:700;"><span>Shell Aliases</span><span style="color:#38bdf8;">FAST SWAP</span></div>
          </div>`;
      case 'lab-3':
        return `
          <div class="poster-card" style="background:linear-gradient(155deg,#291506,#78350f);color:#fff;">
            <div><div style="font-size:9px;font-weight:700;letter-spacing:0.1em;color:#fde68a;text-transform:uppercase;">AI CINEMA</div><div class="font-display" style="margin-top:4px;font-size:19px;font-weight:800;">NGƯỜI GIEO NẮNG</div></div>
            <div style="font-size:11px;color:#fef3c7;">Documentary tribute honoring teachers at Trường THPT Thống Nhất B.</div>
            <div style="display:flex;justify-content:space-between;border-top:1px solid rgba(255,255,255,0.18);padding-top:8px;font-size:10px;font-weight:700;"><span>Nov 2026</span><span style="color:#ffd43b;">FILM</span></div>
          </div>`;
      case 'lab-4':
        return `
          <div class="poster-card" style="background:linear-gradient(155deg,#081c24,#0a4d5c);color:#fff;">
            <div><div style="font-size:9px;font-weight:700;letter-spacing:0.1em;color:#7ee8fa;text-transform:uppercase;">TOOLING</div><div class="font-display" style="margin-top:4px;font-size:19px;font-weight:800;">DEV WORKFLOW</div></div>
            <div style="font-family:var(--mono);font-size:9.5px;color:#d0f0f7;line-height:1.55;">Cursor · Claude CLI<br/>VS Code · PlatformIO<br/>Firebase · RustDesk</div>
            <div style="display:flex;justify-content:space-between;border-top:1px solid rgba(255,255,255,0.16);padding-top:8px;font-size:10px;font-weight:700;"><span>i5-6200U</span><span style="color:#ffd43b;">LEAN</span></div>
          </div>`;
      default:
        return `<div class="poster-card" style="background:var(--ink);color:#fff;align-items:center;justify-content:center;"><span class="font-display" style="font-size:22px;font-weight:800;">${esc(title)}</span></div>`;
    }
  }

  // =========================================================================
  // 7. TRẠNG THÁI ỨNG DỤNG & RENDER GIAO DIỆN
  // =========================================================================
  const THEME_STORAGE_KEY = 'ln-portfolio-theme';

  function getActiveTheme() {
    const attr = document.documentElement.getAttribute('data-theme');
    return attr === 'light' ? 'light' : 'dark';
  }

  function applyTheme(nextTheme, announce = false) {
    const theme = nextTheme === 'light' ? 'light' : 'dark';
    state.theme = theme;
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

  const state = {
    theme: getActiveTheme(),
    portraitMode: 'studio',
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

  function parseSlugFromLocation() {
    const hashMatch = window.location.hash.match(/^#\/project\/([^/]+)$/);
    if (hashMatch) return decodeURIComponent(hashMatch[1]);
    const pathMatch = window.location.pathname.match(/\/project\/([^/]+)\/?$/);
    return pathMatch ? decodeURIComponent(pathMatch[1]) : null;
  }

  function setRouteSlug(slug, restoreHomeScroll = false) {
    const root = document.getElementById('app');
    if (slug && !state.activeSlug) {
      state.savedHomeScrollY = window.scrollY;
    } else if (!slug && !restoreHomeScroll) {
      state.savedHomeScrollY = 0;
    }

    const commit = () => {
      state.activeSlug = slug;
      const targetHash = slug ? `#/project/${encodeURIComponent(slug)}` : '';
      if (targetHash) {
        if (window.location.hash !== targetHash) {
          window.history.pushState({ slug }, '', targetHash);
        }
      } else if (window.location.hash.startsWith('#/project/')) {
        window.history.pushState(
          { slug: null },
          '',
          window.location.pathname + window.location.search,
        );
      }

      renderApp();
      const destinationY = !slug && restoreHomeScroll ? state.savedHomeScrollY : 0;
      setImmediateScroll(destinationY);
      requestAnimationFrame(() => {
        if (root) root.classList.remove('is-route-leaving');
      });
    };

    if (!root || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      commit();
      return;
    }
    root.classList.add('is-route-leaving');
    setTimeout(commit, 180);
  }

  function renderHeader(p) {
    return `
      <header class="site-header" id="site-header">
        <div class="header-outer">
          <div class="header-bar">
            <a href="#top" class="header-brand" data-nav-home>
              <span>${esc(p.fullName)}</span>
            </a>
            <nav class="header-nav" aria-label="Sections">
              <ul class="header-nav-list" id="header-nav-list">
                <span class="nav-active-pill" id="nav-active-pill" aria-hidden="true"></span>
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
              <button type="button" class="mobile-menu-btn" id="mobile-menu-toggle" aria-label="Toggle navigation menu" aria-expanded="false">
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
            <li><a href="#contact" class="mobile-dropdown-cta"><span>Contact</span>${ICONS.arrowUpRight}</a></li>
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
        <button type="button" class="chamfer project-poster-btn" data-open-project="${esc(proj.slug)}" aria-label="Open ${esc(proj.title)} case study">
          <div class="project-poster-inner">
            ${renderPosterHtml(proj.posterKind, proj.image, proj.alt, proj.title)}
          </div>
          <span class="project-hover-badge" aria-hidden="true">
            <span>Case study</span>${ICONS.arrowUpRight}
          </span>
        </button>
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
      </li>`,
      )
      .join('');
  }

  function getFilterCounts() {
    const counts = { all: PROJECTS.length, web: 0, data: 0, hardware: 0 };
    PROJECTS.forEach((proj) => {
      if (counts[proj.filterGroup] !== undefined) counts[proj.filterGroup]++;
    });
    return counts;
  }

  function renderHome() {
    const p = state.profile;
    const latest = PROJECTS.find((item) => item.slug === p.latestProjectSlug) || PROJECTS[0];
    const spark = buildSparklineData([18, 22, 34, 41, 37, 45, 39, 48], 180, 32);
    const filtered =
      state.projectFilter === 'all'
        ? PROJECTS
        : PROJECTS.filter((item) => item.filterGroup === state.projectFilter);
    const filterCounts = getFilterCounts();

    const ach = ACHIEVEMENTS[0];
    const activeSlide = ach.slides[state.achievementSlideIdx] || ach.slides[0];

    return `
      <a href="#about" class="sr-only skip-link">Skip to content</a>
      ${renderHeader(p)}
      <main>
        <!-- HERO -->
        <section id="top" class="hero-section">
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
                  <div class="portrait-mask" id="hero-portrait-lens" aria-label="Di chuột qua ảnh chân dung để chuyển đổi sang phiên bản liquid chrome">
                    <div class="portrait-border-halo" aria-hidden="true"></div>
                    <div class="portrait-border-beam" aria-hidden="true"></div>
                    <div class="portrait-clip">
                      <img
                        src="${esc(p.studioPortrait)}"
                        alt="Studio portrait of ${esc(p.fullName)}"
                        decoding="async"
                        fetchpriority="high"
                        class="portrait-img portrait-studio"
                        id="hero-portrait-img"
                      />
                      <img
                        src="${esc(p.auraPortrait)}"
                        alt="Liquid chrome aura portrait of ${esc(p.fullName)}"
                        decoding="async"
                        class="portrait-img portrait-aura"
                        id="hero-portrait-aura-img"
                      />
                      <div class="portrait-cursor-ring" id="portrait-cursor-ring" aria-hidden="true"></div>
                      <div class="portrait-fallback font-display" id="hero-portrait-fallback">
                        <span style="font-size:48px;font-weight:800;letter-spacing:-0.03em;">${esc(p.monogram || 'LN')}</span>
                        <span style="font-family:var(--mono);font-size:11px;letter-spacing:0.1em;color:var(--yellow);text-transform:uppercase;">${esc(p.currentlyRole)}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <aside class="hero-right" aria-label="At a glance">
                <div class="bracket-frame bracket-hover spotlight-card telemetry-card">
                  ${bracketCorners()}
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                    <p class="kicker">Currently</p>
                    <span class="live-dot" aria-hidden="true"></span>
                  </div>
                  <p class="telemetry-title">${esc(p.currentlyRole)}</p>
                  <p class="telemetry-sub">${esc(p.currentlyOrg)}</p>
                </div>

                <div class="bracket-frame bracket-hover spotlight-card telemetry-card" style="padding:0;">
                  ${bracketCorners()}
                  <button type="button" class="telemetry-btn" data-open-project="${esc(latest.slug)}">
                    <div style="display:flex;justify-content:space-between;align-items:center;">
                      <p class="kicker">Latest project</p>
                      <span style="color:var(--accent-teal);">${ICONS.arrowUpRight}</span>
                    </div>
                    <p class="telemetry-title">${esc(latest.title)}</p>
                    <p class="telemetry-sub">${esc(latest.category)}</p>
                    <svg viewBox="0 0 180 32" class="sparkline-svg" fill="none" aria-hidden="true" style="color:var(--accent-teal);">
                      <defs>
                        <linearGradient id="sparkAreaGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stop-color="currentColor" stop-opacity="0.28" />
                          <stop offset="100%" stop-color="currentColor" stop-opacity="0" />
                        </linearGradient>
                      </defs>
                      <path d="${spark.area}" fill="url(#sparkAreaGrad)" />
                      <path d="${spark.line}" stroke="currentColor" stroke-width="2" stroke-linecap="round" class="animate-spark" />
                      <circle cx="${spark.endX}" cy="${spark.endY}" r="3.2" fill="currentColor" class="spark-dot" />
                    </svg>
                  </button>
                </div>

                <div class="bracket-frame bracket-hover spotlight-card telemetry-card">
                  ${bracketCorners()}
                  <p class="kicker">At a glance</p>
                  <dl class="glance-grid">
                    <div><dt>Projects</dt><dd class="font-display tabular-nums" data-countup="${PROJECTS.length}">${PROJECTS.length}</dd></div>
                    <div><dt>Skills</dt><dd class="font-display tabular-nums" data-countup="${SKILL_GROUPS.reduce((sum, g) => sum + g.items.length, 0)}">${SKILL_GROUPS.reduce((sum, g) => sum + g.items.length, 0)}</dd></div>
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
              <h2 class="font-display section-h2" style="color:#fff;">About</h2>
              <div class="section-sub-right">
                <p class="kicker kicker-yellow">Who I am</p>
                <p style="color:var(--ink-dark-muted);">${esc(p.location)}</p>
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
                    ${bracketCorners()}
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
                <p style="color:var(--fg-soft);">Hardware &amp; Software</p>
              </div>
            </div>

            <div class="bracket-frame spotlight-card ach-card reveal" style="--i:1;">
              ${bracketCorners()}
              <div class="ach-grid">
                <div class="ach-media-col">
                  <div class="chamfer ach-carousel-box" id="ach-carousel-box">
                    <span class="ach-zoom-hint" aria-hidden="true">${ICONS.zoom}<span>Inspect</span></span>
                    <button type="button" class="ach-inspect-btn" id="ach-inspect-btn" aria-label="Inspect ${esc(activeSlide.caption)}">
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
                      <button type="button" class="ach-arrow-btn" id="ach-prev-btn" aria-label="Previous slide">${ICONS.chevronLeft}</button>
                      <div class="ach-dots">
                        ${ach.slides
                          .map(
                            (s, i) =>
                              `<button type="button" class="ach-dot ${i === state.achievementSlideIdx ? 'is-active' : ''}" data-ach-dot="${i}" aria-label="Slide ${i + 1} of ${ach.slides.length}"></button>`,
                          )
                          .join('')}
                      </div>
                      <button type="button" class="ach-arrow-btn" id="ach-next-btn" aria-label="Next slide">${ICONS.chevronRight}</button>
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
                    ${ach.tags
                      .map(
                        (t, idx) =>
                          `${idx > 0 ? '<span aria-hidden="true">·</span>' : ''}<span class="tag-box">${esc(t)}</span>`,
                      )
                      .join('')}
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
        <section id="skills" class="section-light">
          ${renderTopoSvg(false, 3.7)}
          <div class="container">
            <div class="section-head reveal reveal-wipe">
              <h2 class="font-display section-h2">Skills</h2>
              <div class="section-sub-right">
                <p class="kicker">What I work with</p>
                <p style="color:var(--fg-soft);">${SKILL_GROUPS.length} core domains</p>
              </div>
            </div>

            <div class="skills-grid">
              ${SKILL_GROUPS.map(
                (g, gIdx) => `
                <article class="bracket-frame bracket-hover spotlight-card skill-card reveal" style="--i:${gIdx};">
                  ${bracketCorners()}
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
              <div class="filter-bar" id="project-filter-bar" role="group" aria-label="Filter projects by category">
                <span class="filter-active-pill" id="filter-active-pill" aria-hidden="true"></span>
                ${[
                  { id: 'all', label: 'All works' },
                  { id: 'web', label: 'Web & Media' },
                  { id: 'data', label: 'Bots & Linux' },
                  { id: 'hardware', label: 'IoT & Hardware' },
                ]
                  .map(
                    (tab) =>
                      `<button type="button" class="filter-btn ${state.projectFilter === tab.id ? 'is-active' : ''}" data-filter="${tab.id}" aria-pressed="${state.projectFilter === tab.id}"><span>${tab.label}</span><span class="filter-count tabular-nums">${filterCounts[tab.id]}</span></button>`,
                  )
                  .join('')}
              </div>
            </div>

            <ul class="projects-grid" id="projects-grid">
              ${renderProjectCardsMarkup(filtered)}
            </ul>
          </div>
        </section>

        <!-- FEATURED BUILDS & LAB -->
        <section id="business" class="section-light">
          ${renderTopoSvg(false, 6.1)}
          <div class="container">
            <div class="section-head reveal reveal-wipe">
              <h2 class="font-display section-h2">Featured Lab</h2>
              <div class="section-sub-right">
                <p class="kicker">Active builds</p>
                <p style="color:var(--fg-soft);">Web, IoT &amp; Linux</p>
              </div>
            </div>

            <div class="sub-divider">
              <p class="kicker">Flagship</p>
              <div class="sub-divider-row">
                <h3 class="font-display">Core platforms</h3>
                <p style="font-size:14px;color:var(--fg-soft);">Built &amp; deployed by me</p>
              </div>
            </div>

            <ul class="saas-list">
              ${SAAS_VENTURES.map((v, idx) => {
                const rev = idx % 2 === 1;
                const accentColor = v.accentColor === 'blue' ? 'var(--accent-blue)' : 'var(--accent-teal)';
                return `
                  <li class="reveal" style="--i:${idx};">
                    <article class="bracket-frame spotlight-card saas-card">
                      ${bracketCorners()}
                      <div class="saas-visual-col ${rev ? 'is-reversed' : ''}">
                        <span class="status-pill"><span class="live-dot" aria-hidden="true"></span><span>${esc(v.status)}</span></span>
                        <div class="tilted-frame ${rev ? 'tilt-right' : ''}">
                          <div class="chamfer tilted-box">
                            ${renderPosterHtml(v.posterKind, null, v.alt, v.title)}
                          </div>
                        </div>
                        <p class="saas-domain">${esc(v.domain)}</p>
                      </div>
                      <div class="saas-body-col ${rev ? 'is-reversed' : ''}">
                        <p class="kicker">${esc(v.kicker)}</p>
                        <h3 class="font-display saas-title">${esc(v.title)}</h3>
                        <p class="saas-tagline" style="color:${accentColor};">${esc(v.tagline)}</p>
                        <p class="ach-desc">${esc(v.description)}</p>
                        <ul class="saas-bullets">
                          ${v.bullets
                            .map(
                              (b) =>
                                `<li><span style="color:${accentColor};">${ICONS.check}</span><span>${esc(b)}</span></li>`,
                            )
                            .join('')}
                        </ul>
                        <div class="tag-row">
                          ${v.tags.map((t) => `<span class="tag-box">${esc(t)}</span>`).join('')}
                        </div>
                        <div class="saas-footer">
                          <button type="button" class="underline-link" data-open-project="${esc(v.detailSlug)}"><span>${esc(v.detailLabel)}</span>${ICONS.arrowUpRight}</button>
                          <a href="${esc(safeUrl(v.visitUrl))}" target="_blank" rel="noopener noreferrer" class="chamfer btn-teal ${v.accentColor === 'blue' ? 'btn-blue' : ''}"><span>Open link</span>${ICONS.arrowUpRight}</a>
                        </div>
                      </div>
                    </article>
                  </li>`;
              }).join('')}
            </ul>

            <div class="sub-divider" style="margin-top:80px;">
              <p class="kicker">Personal Space</p>
              <div class="sub-divider-row">
                <h3 class="font-display">Linux &amp; creative craft</h3>
                <p style="font-size:14px;color:var(--fg-soft);">Daily environment &amp; AI video</p>
              </div>
            </div>

            <div class="bracket-frame spotlight-card retail-box reveal" style="--i:1;">
              ${bracketCorners()}
              <div class="retail-head">
                <div class="retail-brand">
                  <div class="retail-emblem">
                    <span class="font-display" style="font-size:18px;font-weight:800;color:var(--accent-teal);line-height:1;">LN</span>
                    <span style="font-size:8px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;">Lab</span>
                  </div>
                  <div>
                    <p class="kicker">${esc(RETAIL_VENTURE.kicker)}</p>
                    <h3 class="font-display" style="margin-top:4px;font-size:32px;font-weight:800;text-transform:uppercase;">${esc(RETAIL_VENTURE.title)}</h3>
                    <p style="margin-top:8px;max-width:560px;font-size:15px;color:var(--fg-soft);">${esc(RETAIL_VENTURE.description)}</p>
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
                <span>Dong Nai City · <strong id="local-time-clock" class="tabular-nums" style="color:#fff;">--:-- ICT</strong></span>
              </div>
            </div>
            <ul class="contact-list">
              ${p.contacts
                .map((c, cIdx) => {
                  const ext = c.href.startsWith('http');
                  return `
                  <li class="reveal" style="--i:${cIdx};">
                    <div class="bracket-frame bracket-dark bracket-hover spotlight-card contact-link-box">
                      ${bracketCorners()}
                      <a href="${esc(safeUrl(c.href))}" ${ext ? 'target="_blank" rel="noopener noreferrer"' : ''} class="contact-link">
                        <span class="contact-label">${esc(c.label)}</span>
                        <span class="contact-val">${esc(c.value)}</span>
                        <span style="color:rgba(255,255,255,0.75);">${ICONS.arrowUpRight}</span>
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
            <span class="font-display" style="font-size:14px;font-weight:800;color:#fff;text-transform:uppercase;">${esc(p.fullName)}</span>
            <div class="footer-bottom-right">
              <span style="text-transform:uppercase;letter-spacing:0.06em;">${esc(p.footerCredit)}</span>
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
    const marqueeLoop = [...project.marqueeItems, ...project.marqueeItems];

    return `
      <div class="detail-view">
        <header class="detail-header">
          <div class="detail-header-inner">
            <button type="button" id="back-home-btn" class="detail-back-pill">
              ${ICONS.arrowLeft}<span>Portfolio</span>
            </button>
            <button type="button" data-back-home class="font-display" style="font-size:14px;font-weight:800;text-transform:uppercase;">
              ${esc(state.profile.fullName)}
            </button>
            <div class="detail-header-right">
              <span class="font-mono detail-meta-label">${esc(project.year)} · ${esc(project.title)}</span>
              ${renderThemeToggleButton()}
            </div>
          </div>
        </header>

        <main style="position:relative;overflow:hidden;padding-bottom:96px;">
          ${renderTopoSvg(false, 9.2)}
          <div class="container" style="padding-top:28px;">
            <div class="chamfer-lg detail-banner">
              ${renderPosterHtml(project.posterKind, project.image, project.alt, project.title)}
            </div>
          </div>

          <div class="marquee-ribbon">
            <div class="marquee-track">
              ${marqueeLoop
                .map(
                  (text) =>
                    `<span class="font-display marquee-item"><span>${esc(text)}</span><span aria-hidden="true" style="color:var(--teal);">✦</span></span>`,
                )
                .join('')}
            </div>
          </div>

          <div class="container" style="padding-top:24px;">
            <div class="detail-body-grid">
              <div class="detail-left">
                <h1 class="font-display" style="font-size:clamp(3rem,6vw,4.8rem);line-height:0.88;font-weight:800;text-transform:uppercase;">${esc(project.title)}</h1>
                <dl style="margin-top:32px;display:grid;grid-template-columns:repeat(2,1fr);gap:16px;">
                  <div class="bracket-frame spotlight-card detail-card">
                    ${bracketCorners()}
                    <dt class="kicker" style="font-size:10px;">Role</dt>
                    <dd style="margin-top:4px;font-size:14px;font-weight:600;">${esc(project.role)}</dd>
                  </div>
                  <div class="bracket-frame spotlight-card detail-card">
                    ${bracketCorners()}
                    <dt class="kicker" style="font-size:10px;">Team</dt>
                    <dd style="margin-top:4px;font-size:14px;font-weight:600;">${esc(project.team)}</dd>
                  </div>
                </dl>
                ${
                  project.liveUrl
                    ? `<div style="margin-top:24px;"><a href="${esc(safeUrl(project.liveUrl))}" target="_blank" rel="noopener noreferrer" class="chamfer btn-teal" style="padding:13px 22px;"><span>Visit live project</span>${ICONS.arrowUpRight}</a></div>`
                    : ''
                }
              </div>

              <div class="detail-right" style="display:flex;flex-direction:column;gap:32px;">
                <div>
                  <p class="kicker">— ${esc(project.category)}</p>
                  <p style="margin-top:12px;font-size:18px;line-height:1.68;">${esc(project.overview)}</p>
                </div>

                <dl class="detail-metrics">
                  ${project.metrics
                    .map(
                      (m) =>
                        `<div><dt class="font-mono" style="font-size:10px;font-weight:700;letter-spacing:0.08em;color:var(--fg-soft);text-transform:uppercase;">${esc(m.label)}</dt><dd class="font-display tabular-nums" style="margin-top:4px;font-size:24px;font-weight:800;">${esc(m.value)}</dd></div>`,
                    )
                    .join('')}
                </dl>

                <div class="detail-two-col">
                  <div class="bracket-frame spotlight-card detail-card detail-card-lg">
                    ${bracketCorners()}
                    <h2 class="kicker">The Challenge</h2>
                    <p style="margin-top:8px;font-size:14px;line-height:1.68;color:var(--fg-soft);">${esc(project.problem)}</p>
                  </div>
                  <div class="bracket-frame spotlight-card detail-card detail-card-lg">
                    ${bracketCorners()}
                    <h2 class="kicker">The Solution</h2>
                    <p style="margin-top:8px;font-size:14px;line-height:1.68;color:var(--fg-soft);">${esc(project.solution)}</p>
                  </div>
                </div>

                <div>
                  <h2 class="kicker">Key Highlights</h2>
                  <ul style="margin-top:12px;display:flex;flex-direction:column;gap:10px;">
                    ${project.highlights
                      .map((h) => `<li style="display:flex;align-items:flex-start;gap:10px;font-size:14.5px;">${ICONS.checkCircle}<span>${esc(h)}</span></li>`)
                      .join('')}
                  </ul>
                </div>

                <div>
                  <h2 class="kicker">Tech Stack</h2>
                  <div class="tag-row" style="margin-top:12px;">
                    ${project.stack.map((t) => `<span class="tag-box detail-tag">${esc(t)}</span>`).join('')}
                  </div>
                </div>
              </div>
            </div>

            <nav class="detail-nav" aria-label="Adjacent projects">
              <button type="button" class="bracket-frame bracket-hover detail-adj-btn" data-open-project="${esc(prev.slug)}">
                ${bracketCorners()}
                <span style="display:flex;align-items:center;gap:14px;">
                  <span style="color:var(--accent-teal);">${ICONS.arrowLeft}</span>
                  <span>
                    <span class="font-mono" style="display:block;font-size:10px;font-weight:700;letter-spacing:0.08em;color:var(--fg-soft);text-transform:uppercase;">Previous project</span>
                    <span class="font-display" style="font-size:20px;font-weight:800;text-transform:uppercase;">${esc(prev.title)}</span>
                  </span>
                </span>
              </button>
              <button type="button" class="bracket-frame bracket-hover detail-adj-btn is-next" data-open-project="${esc(next.slug)}">
                ${bracketCorners()}
                <span style="display:flex;align-items:center;gap:14px;">
                  <span>
                    <span class="font-mono" style="display:block;font-size:10px;font-weight:700;letter-spacing:0.08em;color:var(--fg-soft);text-transform:uppercase;">Next project</span>
                    <span class="font-display" style="font-size:20px;font-weight:800;text-transform:uppercase;">${esc(next.title)}</span>
                  </span>
                  <span style="color:var(--accent-teal);">${ICONS.arrowRight}</span>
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
          <div style="display:flex;justify-content:space-between;align-items:center;gap:16px;padding-bottom:16px;">
            <div>
              <p class="kicker kicker-yellow">${esc(item.subtitle || `Item ${state.lightboxIndex + 1} of ${total}`)}</p>
              <h3 class="font-display" style="margin-top:2px;font-size:20px;font-weight:800;text-transform:uppercase;">${esc(item.title)}</h3>
            </div>
            <button type="button" id="lightbox-close-btn" aria-label="Close lightbox" style="width:40px;height:40px;display:flex;align-items:center;justify-content:center;border-radius:9999px;border:1px solid rgba(255,255,255,0.2);background:rgba(255,255,255,0.06);color:#fff;">
              ${ICONS.close}
            </button>
          </div>
          <div class="chamfer lightbox-media" id="lightbox-media">
            ${renderPosterHtml(item.posterKind || 'image', item.image, item.alt || item.title, item.title)}
          </div>
          ${
            total > 1
              ? `<div style="margin-top:16px;display:flex;justify-content:space-between;align-items:center;">
                  <button type="button" id="lightbox-prev-btn" class="lightbox-nav-btn">${ICONS.chevronLeft}<span>Prev</span></button>
                  <span class="font-mono tabular-nums" style="font-size:12px;color:var(--ink-dark-muted);">${state.lightboxIndex + 1} / ${total}</span>
                  <button type="button" id="lightbox-next-btn" class="lightbox-nav-btn"><span>Next</span>${ICONS.chevronRight}</button>
                </div>`
              : ''
          }
        </div>
      </div>
    `;
  }

  // =========================================================================
  // 8. TOUCHPAD-AWARE SMOOTH SCROLL, SCROLL-SPY PILLS & MICRO-INTERACTIONS
  // =========================================================================
  let smoothCurrentY = window.scrollY;
  let smoothTargetY = window.scrollY;
  let smoothRafId = null;
  let smoothInitialized = false;
  let lastHeaderScrollY = window.scrollY;
  let smoothLastTs = 0;
  let lastWheelEventTs = 0;
  let scrollFramePending = false;

  function updateScrollProgress() {
    const bar = document.getElementById('scroll-progress-bar');
    if (!bar) return;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const ratio = Math.max(0, Math.min(1, window.scrollY / maxScroll));
    bar.style.transform = `scaleX(${ratio.toFixed(4)})`;
  }

  function updateNavActivePill(targetId) {
    const list = document.getElementById('header-nav-list');
    const pill = document.getElementById('nav-active-pill');
    if (!list || !pill) return;

    const effectiveId = state.hoveredNavId || targetId || state.activeSection;
    if (!effectiveId) {
      list.style.setProperty('--pill-opacity', '0');
      return;
    }

    const activeLink = list.querySelector(`[data-nav-sec="${effectiveId}"]`);
    if (!activeLink) {
      list.style.setProperty('--pill-opacity', '0');
      return;
    }

    const x = activeLink.offsetLeft;
    const w = activeLink.offsetWidth;
    list.style.setProperty('--pill-x', `${x}px`);
    list.style.setProperty('--pill-w', `${w}px`);
    list.style.setProperty('--pill-opacity', '1');
  }

  function updateScrollSpy() {
    if (state.activeSlug) return;
    const y = window.scrollY;
    const probe = y + window.innerHeight * 0.34;
    let current = '';

    for (let i = 0; i < NAV_SECTIONS.length; i++) {
      const sec = document.getElementById(NAV_SECTIONS[i].id);
      if (!sec) continue;
      const top = sec.offsetTop;
      if (probe >= top - 40) {
        current = NAV_SECTIONS[i].id;
      }
    }

    if (y < 200) current = '';

    if (current !== state.activeSection) {
      state.activeSection = current;
      document.querySelectorAll('[data-nav-sec]').forEach((link) => {
        link.classList.toggle('is-active', link.getAttribute('data-nav-sec') === current);
      });
      document.querySelectorAll('[data-mobile-sec]').forEach((link) => {
        link.classList.toggle('is-active', link.getAttribute('data-mobile-sec') === current);
      });
      updateNavActivePill(current);
    }
  }

  function updateFilterActivePill() {
    const bar = document.getElementById('project-filter-bar');
    if (!bar) return;
    const activeBtn = bar.querySelector(`.filter-btn[data-filter="${state.projectFilter}"]`);
    if (!activeBtn) {
      bar.classList.remove('has-pill');
      bar.style.setProperty('--fpill-opacity', '0');
      return;
    }
    const buttons = Array.from(bar.querySelectorAll('.filter-btn'));
    const firstTop = buttons[0] ? buttons[0].offsetTop : 0;
    const wrapped = buttons.some((b) => Math.abs(b.offsetTop - firstTop) > 8);
    if (wrapped) {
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
    updateHeaderScroll();
    updateScrollProgress();
    updateScrollSpy();
    scheduleHeroParallax();
  }

  function requestScrollVisualUpdate() {
    if (!scrollFramePending) {
      scrollFramePending = true;
      requestAnimationFrame(onScrollVisualUpdate);
    }
  }

  function setImmediateScroll(y) {
    if (smoothRafId) {
      cancelAnimationFrame(smoothRafId);
      smoothRafId = null;
    }
    const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const clamped = Math.max(0, Math.min(maxScroll, y));
    smoothCurrentY = clamped;
    smoothTargetY = clamped;
    lastHeaderScrollY = clamped;
    window.scrollTo({ top: clamped, behavior: 'auto' });
    onScrollVisualUpdate();
  }

  function animateScrollTo(targetY) {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const clamped = Math.max(0, Math.min(maxScroll, targetY));
    if (reducedMotion) {
      setImmediateScroll(clamped);
      return;
    }
    smoothCurrentY = window.scrollY;
    smoothTargetY = clamped;
    if (!smoothRafId) {
      smoothLastTs = performance.now();
      smoothRafId = requestAnimationFrame(stepSmoothScroll);
    }
  }

  function stepSmoothScroll(ts) {
    if (state.lightboxIndex !== null) {
      smoothRafId = null;
      return;
    }
    const now = ts || performance.now();
    const dt = Math.min(0.05, Math.max(0.001, (now - smoothLastTs) / 1000));
    smoothLastTs = now;
    const diff = smoothTargetY - smoothCurrentY;
    if (Math.abs(diff) < 0.35) {
      window.scrollTo(0, Math.round(smoothTargetY));
      smoothCurrentY = smoothTargetY;
      smoothRafId = null;
      onScrollVisualUpdate();
      return;
    }
    const alpha = 1 - Math.exp(-13.2 * dt);
    smoothCurrentY += diff * alpha;
    window.scrollTo(0, smoothCurrentY);
    onScrollVisualUpdate();
    smoothRafId = requestAnimationFrame(stepSmoothScroll);
  }

  function isLikelyPrecisionTouchpad(e, dtMs) {
    if (e.deltaMode !== 0) return false;
    if (Math.abs(e.deltaX) > 0) return true;
    if (!Number.isInteger(e.deltaY)) return true;
    const absY = Math.abs(e.deltaY);
    if (absY < 42 && dtMs < 32) return true;
    return false;
  }

  function initSmoothScroll() {
    if (smoothInitialized) return;
    smoothInitialized = true;

    window.addEventListener(
      'wheel',
      (e) => {
        if (e.ctrlKey || e.metaKey) return;
        if (state.lightboxIndex !== null) return;
        if (e.target && e.target.closest && e.target.closest('.modal-backdrop')) return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        const now = performance.now();
        const wheelDt = now - lastWheelEventTs;
        lastWheelEventTs = now;

        if (isLikelyPrecisionTouchpad(e, wheelDt)) {
          if (smoothRafId) {
            cancelAnimationFrame(smoothRafId);
            smoothRafId = null;
          }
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
        else if (e.deltaMode === 2) dy *= window.innerHeight * 0.88;
        const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
        smoothTargetY = Math.max(0, Math.min(maxScroll, smoothTargetY + dy));
        if (!smoothRafId) {
          smoothLastTs = now;
          smoothRafId = requestAnimationFrame(stepSmoothScroll);
        }
      },
      { passive: false },
    );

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

    window.addEventListener(
      'touchstart',
      () => {
        if (smoothRafId) {
          cancelAnimationFrame(smoothRafId);
          smoothRafId = null;
          smoothCurrentY = window.scrollY;
          smoothTargetY = window.scrollY;
        }
      },
      { passive: true },
    );

    window.addEventListener('resize', () => {
      updateNavActivePill();
      updateFilterActivePill();
      updateScrollProgress();
    });
  }

  let spotlightInitialized = false;
  let spotRaf = null;
  let spotTargetCard = null;
  let spotClientX = 0;
  let spotClientY = 0;

  function initSpotlightTracker() {
    if (spotlightInitialized) return;
    spotlightInitialized = true;

    document.addEventListener(
      'pointermove',
      (e) => {
        if (e.pointerType === 'touch') return;
        const card = e.target && e.target.closest ? e.target.closest('.spotlight-card') : null;
        if (!card) return;
        spotTargetCard = card;
        spotClientX = e.clientX;
        spotClientY = e.clientY;
        if (!spotRaf) {
          spotRaf = requestAnimationFrame(() => {
            spotRaf = null;
            if (!spotTargetCard) return;
            const rect = spotTargetCard.getBoundingClientRect();
            const x = spotClientX - rect.left;
            const y = spotClientY - rect.top;
            spotTargetCard.style.setProperty('--mx', `${x.toFixed(1)}px`);
            spotTargetCard.style.setProperty('--my', `${y.toFixed(1)}px`);
          });
        }
      },
      { passive: true },
    );
  }

  function initScrollReveal(scope = document) {
    const nodes = scope.querySelectorAll('.reveal:not(.is-visible)');
    if (!nodes.length) return;
    if (!('IntersectionObserver' in window)) {
      nodes.forEach((n) => n.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -36px 0px' },
    );
    nodes.forEach((n) => observer.observe(n));
  }

  function initCountUpMetrics(scope = document) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const counters = scope.querySelectorAll('[data-countup]:not(.is-counted)');
    if (!counters.length) return;

    const runCount = (el) => {
      el.classList.add('is-counted');
      const target = Number(el.getAttribute('data-countup')) || 0;
      const duration = 900;
      const startTs = performance.now();
      const tick = (now) => {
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
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            runCount(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 },
    );
    counters.forEach((c) => obs.observe(c));
  }

  let targetPX = 0;
  let targetPY = 0;
  let currentPX = 0;
  let currentPY = 0;
  let currentScrollP = 0;
  let parallaxRafId = null;
  let parallaxLastTs = 0;

  function scheduleHeroParallax() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!document.getElementById('hero-parallax')) return;
    if (!parallaxRafId) {
      parallaxLastTs = performance.now();
      parallaxRafId = requestAnimationFrame(tickHeroParallax);
    }
  }

  function tickHeroParallax(ts) {
    const el = document.getElementById('hero-parallax');
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      parallaxRafId = null;
      return;
    }
    const now = ts || performance.now();
    const dt = Math.min(0.05, Math.max(0.001, (now - parallaxLastTs) / 1000));
    parallaxLastTs = now;

    const targetScrollP = Math.min(36, Math.max(0, window.scrollY * 0.045));
    const alpha = 1 - Math.exp(-9 * dt);
    currentPX += (targetPX - currentPX) * alpha;
    currentPY += (targetPY - currentPY) * alpha;
    currentScrollP += (targetScrollP - currentScrollP) * alpha;

    const totalY = currentPY + currentScrollP;
    el.style.transform = `translate3d(${currentPX.toFixed(2)}px, ${totalY.toFixed(2)}px, 0)`;

    const settled =
      Math.abs(targetPX - currentPX) < 0.03 &&
      Math.abs(targetPY - currentPY) < 0.03 &&
      Math.abs(targetScrollP - currentScrollP) < 0.03;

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

  function initHeroParallax() {
    const hero = document.getElementById('top');
    const stage = document.getElementById('hero-parallax');
    const portraitImg = document.getElementById('hero-portrait-img');
    const portraitAuraImg = document.getElementById('hero-portrait-aura-img');
    const portraitFallback = document.getElementById('hero-portrait-fallback');
    const portraitLens = document.getElementById('hero-portrait-lens');
    const cursorRing = document.getElementById('portrait-cursor-ring');

    const bindLoadState = (img, isPrimary) => {
      if (!img) return;
      const markLoaded = () => img.classList.add('is-loaded');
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

    if (portraitLens && portraitAuraImg) {
      let lensActive = false;
      let targetX = 192;
      let targetY = 220;
      let curX = 192;
      let curY = 220;
      let targetR = 0;
      let curR = 0;
      let lensRafId = null;
      const LENS_RADIUS = 132;

      const tickLens = () => {
        curX += (targetX - curX) * 0.22;
        curY += (targetY - curY) * 0.22;
        curR += (targetR - curR) * 0.18;

        const r = curR < 0.6 ? 0 : curR;
        const maskVal =
          r > 0
            ? `radial-gradient(circle ${r.toFixed(1)}px at ${curX.toFixed(1)}px ${curY.toFixed(1)}px, #000 0%, #000 58%, rgba(0,0,0,0.45) 82%, transparent 100%)`
            : `radial-gradient(circle 0px at ${curX.toFixed(1)}px ${curY.toFixed(1)}px, #000 0%, transparent 100%)`;

        portraitAuraImg.style.webkitMaskImage = maskVal;
        portraitAuraImg.style.maskImage = maskVal;

        if (cursorRing) {
          const scale = Math.max(0.2, r / LENS_RADIUS);
          cursorRing.style.opacity = lensActive && r > 4 ? '1' : '0';
          cursorRing.style.transform = `translate3d(${(curX - 130).toFixed(1)}px, ${(curY - 130).toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
        }

        const done =
          !lensActive &&
          r === 0 &&
          Math.abs(targetR - curR) < 0.2;

        if (done) {
          lensRafId = null;
        } else {
          lensRafId = requestAnimationFrame(tickLens);
        }
      };

      const startLens = () => {
        if (!lensRafId) lensRafId = requestAnimationFrame(tickLens);
      };

      const updatePointer = (clientX, clientY) => {
        const rect = portraitLens.getBoundingClientRect();
        targetX = Math.max(0, Math.min(rect.width, clientX - rect.left));
        targetY = Math.max(0, Math.min(rect.height, clientY - rect.top));
        if (!lensActive) {
          curX = targetX;
          curY = targetY;
          lensActive = true;
          if (stage) stage.classList.add('is-hovering');
        }
        targetR = LENS_RADIUS;
        startLens();
      };

      const hideLens = () => {
        lensActive = false;
        targetR = 0;
        if (stage) stage.classList.remove('is-hovering');
        startLens();
      };

      portraitLens.addEventListener('pointerenter', (e) => updatePointer(e.clientX, e.clientY));
      portraitLens.addEventListener('pointermove', (e) => updatePointer(e.clientX, e.clientY));
      portraitLens.addEventListener('pointerleave', hideLens);
      portraitLens.addEventListener(
        'touchstart',
        (e) => {
          if (e.touches.length) updatePointer(e.touches[0].clientX, e.touches[0].clientY);
        },
        { passive: true },
      );
      portraitLens.addEventListener(
        'touchmove',
        (e) => {
          if (e.touches.length) updatePointer(e.touches[0].clientX, e.touches[0].clientY);
        },
        { passive: true },
      );
      portraitLens.addEventListener('touchend', hideLens, { passive: true });
      portraitLens.addEventListener('touchcancel', hideLens, { passive: true });
    }

    if (!hero || !stage) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    hero.addEventListener('mousemove', (e) => {
      const r = hero.getBoundingClientRect();
      targetPX = ((e.clientX - r.left) / r.width - 0.5) * -18;
      targetPY = ((e.clientY - r.top) / r.height - 0.5) * -12;
      scheduleHeroParallax();
    });
    hero.addEventListener('mouseleave', () => {
      targetPX = 0;
      targetPY = 0;
      scheduleHeroParallax();
    });
    scheduleHeroParallax();
  }

  function updateHeaderScroll() {
    const hdr = document.getElementById('site-header');
    if (!hdr) return;
    const y = window.scrollY;
    hdr.classList.toggle('is-scrolled', y > 48);
    if (state.mobileMenuOpen || y < 520) {
      hdr.classList.remove('is-hidden');
    } else if (y > lastHeaderScrollY + 10) {
      hdr.classList.add('is-hidden');
    } else if (y < lastHeaderScrollY - 6) {
      hdr.classList.remove('is-hidden');
    }
    lastHeaderScrollY = y;
  }

  const ACH_AUTOPLAY_MS = 5500;
  let achProgressElapsed = 0;
  let achRafId = null;
  let achLastTs = 0;
  let achInViewport = false;

  function setAchievementSlide(nextIdx) {
    const ach = ACHIEVEMENTS[0];
    const total = ach.slides.length;
    state.achievementSlideIdx = ((nextIdx % total) + total) % total;
    achProgressElapsed = 0;

    document.querySelectorAll('[data-ach-slide]').forEach((el) => {
      const idx = Number(el.getAttribute('data-ach-slide'));
      el.classList.toggle('is-current', idx === state.achievementSlideIdx);
    });
    document.querySelectorAll('[data-ach-dot]').forEach((dot) => {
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
    const fill = document.getElementById('ach-progress-fill');
    if (fill) fill.style.transform = 'scaleX(0)';
  }

  function tickAchAutoplay(ts) {
    const box = document.getElementById('ach-carousel-box');
    const fill = document.getElementById('ach-progress-fill');
    if (!box || !fill || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      achRafId = null;
      return;
    }
    const now = ts || performance.now();
    const dt = Math.min(100, Math.max(0, now - achLastTs));
    achLastTs = now;

    if (achInViewport && !state.achHovered && state.lightboxIndex === null && !document.hidden) {
      achProgressElapsed += dt;
      if (achProgressElapsed >= ACH_AUTOPLAY_MS) {
        setAchievementSlide(state.achievementSlideIdx + 1);
      } else {
        fill.style.transform = `scaleX(${(achProgressElapsed / ACH_AUTOPLAY_MS).toFixed(4)})`;
      }
    }
    achRafId = requestAnimationFrame(tickAchAutoplay);
  }

  function initAchievementCarousel() {
    if (achRafId) {
      cancelAnimationFrame(achRafId);
      achRafId = null;
    }
    achProgressElapsed = 0;
    const box = document.getElementById('ach-carousel-box');
    if (!box) return;

    box.addEventListener('mouseenter', () => {
      state.achHovered = true;
    });
    box.addEventListener('mouseleave', () => {
      state.achHovered = false;
    });
    box.addEventListener('focusin', () => {
      state.achHovered = true;
    });
    box.addEventListener('focusout', () => {
      state.achHovered = false;
    });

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
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            achInViewport = entry.isIntersecting;
          });
        },
        { threshold: 0.25 },
      );
      obs.observe(box);
    } else {
      achInViewport = true;
    }

    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      achLastTs = performance.now();
      achRafId = requestAnimationFrame(tickAchAutoplay);
    }
  }

  let clockIntervalId = null;
  function updateLocalClock() {
    const el = document.getElementById('local-time-clock');
    if (!el) return;
    try {
      const formatted = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Ho_Chi_Minh',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      }).format(new Date());
      el.textContent = `${formatted} ICT`;
    } catch {
      const now = new Date();
      el.textContent = `${now.toTimeString().slice(0, 8)} ICT`;
    }
  }

  function initLocalClock() {
    if (clockIntervalId) clearInterval(clockIntervalId);
    if (!document.getElementById('local-time-clock')) return;
    updateLocalClock();
    clockIntervalId = setInterval(updateLocalClock, 1000);
  }

  function bindProjectOpeners(scope = document) {
    scope.querySelectorAll('[data-open-project]').forEach((btn) => {
      btn.addEventListener('click', () => {
        setRouteSlug(btn.getAttribute('data-open-project'));
      });
    });
  }

  let filterSwitchTimer = null;

  function applyProjectFilter(filterId) {
    if (state.projectFilter === filterId) return;
    state.projectFilter = filterId;
    clearTimeout(filterSwitchTimer);

    document.querySelectorAll('[data-filter]').forEach((btn) => {
      const active = btn.getAttribute('data-filter') === filterId;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
    updateFilterActivePill();

    const grid = document.getElementById('projects-grid');
    if (!grid) return;
    const filtered =
      filterId === 'all'
        ? PROJECTS
        : PROJECTS.filter((item) => item.filterGroup === filterId);

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      grid.innerHTML = renderProjectCardsMarkup(filtered);
      grid.querySelectorAll('.reveal').forEach((n) => n.classList.add('is-visible'));
      bindProjectOpeners(grid);
      return;
    }

    grid.classList.add('is-switching');
    filterSwitchTimer = setTimeout(() => {
      grid.innerHTML = renderProjectCardsMarkup(filtered);
      bindProjectOpeners(grid);
      void grid.offsetWidth;
      grid.classList.remove('is-switching');
      requestAnimationFrame(() => {
        grid.querySelectorAll('.reveal').forEach((n) => n.classList.add('is-visible'));
      });
    }, 150);
  }

  function bindInteractions() {
    initSmoothScroll();
    initSpotlightTracker();
    onScrollVisualUpdate();
    initScrollReveal();
    initCountUpMetrics();
    initHeroParallax();
    initAchievementCarousel();
    initLocalClock();

    requestAnimationFrame(() => {
      updateNavActivePill();
      updateFilterActivePill();
    });

    const navList = document.getElementById('header-nav-list');
    if (navList) {
      navList.querySelectorAll('[data-nav-sec]').forEach((link) => {
        link.addEventListener('mouseenter', () => {
          state.hoveredNavId = link.getAttribute('data-nav-sec');
          updateNavActivePill();
        });
      });
      navList.addEventListener('mouseleave', () => {
        state.hoveredNavId = null;
        updateNavActivePill();
      });
    }

    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', (e) => {
        const href = anchor.getAttribute('href');
        if (!href || href === '#' || href.startsWith('#/')) return;
        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          const offset = href === '#top' ? 0 : 72;
          const top = href === '#top' ? 0 : target.getBoundingClientRect().top + window.scrollY - offset;
          animateScrollTo(top);
        }
      });
    });

    document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        applyTheme(state.theme === 'dark' ? 'light' : 'dark', true);
      });
    });

    document.querySelectorAll('[data-copy-text]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const val = btn.getAttribute('data-copy-text') || '';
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
      });
    });

    const mobileToggle = document.getElementById('mobile-menu-toggle');
    const mobileDrop = document.getElementById('mobile-dropdown');
    if (mobileToggle && mobileDrop) {
      const setMobileOpen = (open) => {
        state.mobileMenuOpen = open;
        mobileToggle.setAttribute('aria-expanded', String(open));
        mobileToggle.innerHTML = open ? ICONS.close : ICONS.menu;
        if (open) {
          mobileDrop.hidden = false;
          void mobileDrop.offsetWidth;
          mobileDrop.classList.add('is-open');
          const hdr = document.getElementById('site-header');
          if (hdr) hdr.classList.remove('is-hidden');
        } else {
          mobileDrop.classList.remove('is-open');
          setTimeout(() => {
            if (!state.mobileMenuOpen) mobileDrop.hidden = true;
          }, 280);
        }
      };

      mobileToggle.addEventListener('click', () => {
        setMobileOpen(!state.mobileMenuOpen);
      });
      mobileDrop.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => setMobileOpen(false));
      });
    }

    bindProjectOpeners(document);

    const backBtn = document.getElementById('back-home-btn');
    if (backBtn) backBtn.addEventListener('click', () => setRouteSlug(null, true));
    document.querySelectorAll('[data-back-home]').forEach((b) => {
      b.addEventListener('click', () => setRouteSlug(null, false));
    });

    document.querySelectorAll('[data-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        applyProjectFilter(btn.getAttribute('data-filter'));
      });
    });

    const achPrev = document.getElementById('ach-prev-btn');
    const achNext = document.getElementById('ach-next-btn');
    if (achPrev) {
      achPrev.addEventListener('click', () => setAchievementSlide(state.achievementSlideIdx - 1));
    }
    if (achNext) {
      achNext.addEventListener('click', () => setAchievementSlide(state.achievementSlideIdx + 1));
    }
    document.querySelectorAll('[data-ach-dot]').forEach((dot) => {
      dot.addEventListener('click', () => {
        setAchievementSlide(Number(dot.getAttribute('data-ach-dot')));
      });
    });

    const achInspect = document.getElementById('ach-inspect-btn');
    if (achInspect) {
      achInspect.addEventListener('click', () => {
        state.lastFocusedEl = achInspect;
        state.lightboxItems = ACHIEVEMENTS[0].slides.map((s) => ({
          title: ACHIEVEMENTS[0].titleAccent,
          subtitle: s.caption,
          image: s.image,
          posterKind: s.posterKind,
          alt: s.alt,
        }));
        state.lightboxIndex = state.achievementSlideIdx;
        renderModalsOnly();
      });
    }

    document.querySelectorAll('[data-retail-poster]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.lastFocusedEl = btn;
        state.lightboxItems = RETAIL_VENTURE.posters.map((p) => ({
          title: p.title,
          subtitle: p.subtitle,
          posterKind: p.posterKind,
          alt: p.title,
        }));
        state.lightboxIndex = Number(btn.getAttribute('data-retail-poster'));
        renderModalsOnly();
      });
    });
  }

  function closeLightboxAnimated() {
    const lbModal = document.getElementById('lightbox-modal');
    const restoreFocus = () => {
      if (state.lastFocusedEl && typeof state.lastFocusedEl.focus === 'function') {
        state.lastFocusedEl.focus({ preventScroll: true });
      }
      state.lastFocusedEl = null;
    };
    if (!lbModal) {
      state.lightboxIndex = null;
      renderModalsOnly();
      restoreFocus();
      return;
    }
    lbModal.classList.remove('is-open');
    setTimeout(() => {
      state.lightboxIndex = null;
      renderModalsOnly();
      restoreFocus();
    }, 260);
  }

  function updateLightboxSlideInPlace() {
    const lbModal = document.getElementById('lightbox-modal');
    const item = state.lightboxIndex !== null ? state.lightboxItems[state.lightboxIndex] : null;
    if (!lbModal || !item) return false;
    const total = state.lightboxItems.length;
    lbModal.setAttribute('aria-label', item.title);
    const kickerEl = lbModal.querySelector('.kicker-yellow');
    const titleEl = lbModal.querySelector('.lightbox-box h3');
    const mediaEl = lbModal.querySelector('.lightbox-media');
    const counterEl = lbModal.querySelector('.lightbox-box .tabular-nums');
    if (kickerEl) kickerEl.textContent = item.subtitle || `Item ${state.lightboxIndex + 1} of ${total}`;
    if (titleEl) titleEl.textContent = item.title;
    if (mediaEl) {
      mediaEl.style.opacity = '0';
      mediaEl.innerHTML = renderPosterHtml(item.posterKind || 'image', item.image, item.alt || item.title, item.title);
      requestAnimationFrame(() => {
        mediaEl.style.transition = 'opacity 0.28s var(--ease)';
        mediaEl.style.opacity = '1';
      });
    }
    if (counterEl) counterEl.textContent = `${state.lightboxIndex + 1} / ${total}`;
    return true;
  }

  function bindModalInteractions() {
    const lbModal = document.getElementById('lightbox-modal');
    if (lbModal && !lbModal.hidden) {
      void lbModal.offsetWidth;
      lbModal.classList.add('is-open');
      lbModal.addEventListener('click', (e) => {
        if (e.target === lbModal) closeLightboxAnimated();
      });
      const closeBtn = document.getElementById('lightbox-close-btn');
      if (closeBtn) {
        closeBtn.addEventListener('click', closeLightboxAnimated);
        requestAnimationFrame(() => closeBtn.focus({ preventScroll: true }));
      }
      const stepLightbox = (dir) => {
        const len = state.lightboxItems.length;
        if (len <= 1) return;
        state.lightboxIndex = (state.lightboxIndex + dir + len) % len;
        if (!updateLightboxSlideInPlace()) renderModalsOnly();
      };
      const prevBtn = document.getElementById('lightbox-prev-btn');
      if (prevBtn) prevBtn.addEventListener('click', () => stepLightbox(-1));
      const nextBtn = document.getElementById('lightbox-next-btn');
      if (nextBtn) nextBtn.addEventListener('click', () => stepLightbox(1));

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
  }

  function renderModalsOnly() {
    const modalHost = document.getElementById('modal-host');
    if (!modalHost) return;
    modalHost.innerHTML = renderLightbox();
    bindModalInteractions();
  }

  function renderApp() {
    const root = document.getElementById('app');
    state.activeSection = '';
    state.hoveredNavId = null;
    const activeProject = state.activeSlug
      ? PROJECTS.find((p) => p.slug === state.activeSlug)
      : null;
    root.innerHTML = `
      ${activeProject ? renderProjectDetail(activeProject) : renderHome()}
      <div id="modal-host">${renderLightbox()}</div>
    `;
    bindInteractions();
    bindModalInteractions();
  }

  window.addEventListener('popstate', () => {
    const nextSlug = parseSlugFromLocation();
    const returningHome = Boolean(state.activeSlug && !nextSlug);
    state.activeSlug = nextSlug;
    renderApp();
    setImmediateScroll(returningHome ? state.savedHomeScrollY : 0);
  });

  window.addEventListener('hashchange', () => {
    const nextSlug = parseSlugFromLocation();
    if (nextSlug !== state.activeSlug) {
      const returningHome = Boolean(state.activeSlug && !nextSlug);
      state.activeSlug = nextSlug;
      renderApp();
      setImmediateScroll(returningHome ? state.savedHomeScrollY : 0);
    }
  });

  window.addEventListener('keydown', (e) => {
    if (state.lightboxIndex !== null) {
      const len = state.lightboxItems.length;
      if (e.key === 'Escape') {
        closeLightboxAnimated();
      } else if (e.key === 'ArrowRight' && len > 1) {
        state.lightboxIndex = (state.lightboxIndex + 1) % len;
        if (!updateLightboxSlideInPlace()) renderModalsOnly();
      } else if (e.key === 'ArrowLeft' && len > 1) {
        state.lightboxIndex = (state.lightboxIndex - 1 + len) % len;
        if (!updateLightboxSlideInPlace()) renderModalsOnly();
      }
    } else if (state.mobileMenuOpen && e.key === 'Escape') {
      const mobileToggle = document.getElementById('mobile-menu-toggle');
      if (mobileToggle) mobileToggle.click();
    }
  });

  if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
  }

  function forceInitialScroll() {
    if (!state.activeSlug) {
      setImmediateScroll(0);
      requestAnimationFrame(() => setImmediateScroll(0));
    }
  }

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      updateNavActivePill();
      updateFilterActivePill();
    });
  }

  window.addEventListener('load', () => {
    forceInitialScroll();
    updateNavActivePill();
    updateFilterActivePill();
  });

  renderApp();
  setImmediateScroll(0);
})();