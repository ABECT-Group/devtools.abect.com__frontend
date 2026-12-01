export const CREATORS = [
  {
    name: 'Roman Popovych',
    role: 'Full-Stack Software Engineer · Ukraine',
    avatar: '/image/about-avatar.webp',
    bio: [
      '3+ years building production-grade fintech systems where correctness and security are non-negotiable. I have shipped P2P lending platforms, KYC pipelines with biometric verification, banking API integrations (OAuth 2.0, PKCE), and hardened multi-instance infrastructure. Abect Dev Tools started in April 2026 as a practical fix to a frustrating afternoon — and turned into a project I keep building.',
    ],
    tags: [
      'Fintech Systems', 'P2P Lending', 'KYC & Biometrics', 'Node.js', 'MongoDB', 'Redis',
      'Banking APIs', 'OAuth 2.0 / PKCE', 'VPS Hardening', 'mTLS', 'Zero Trust',
      'Browser APIs', 'Canvas API',
    ],
    profiles: [
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/forze-dev/', icon: 'linkedin' },
      { label: 'GitHub', href: 'https://github.com/forze-dev', icon: 'github' },
    ],
  },
  {
    name: 'Belskyi Vadym',
    role: 'Full-Stack Developer · Founder & CEO of Gray Lynx Team · Ukraine',
    avatar: '/image/about-tester.webp',
    bio: [
      '4+ years building full-stack web applications and high-performance iGaming creatives, specializing in React, Node.js, Pixi.js, and WebGL. I ran the complete QA audit of Abect Dev Tools — testing all 50 pages for SEO compliance, Lighthouse scores, and functional accuracy across every converter. The frontend test report I wrote surfaced every functional bug and SEO issue addressed in this release.',
    ],
    tags: [
      'Full-Stack Development', 'Playable Ads', 'iGaming Creatives', 'React', 'Next.js',
      'Node.js', 'MongoDB', 'Express', 'JS/TS', 'Pixi.js', 'Matter.js',
      'GSAP', 'Three.js', 'WebGL', 'Telegram Bots', 'Discord Bots', 'Twitch Bots', 'Gray Lynx Team',
    ],
    profiles: [
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/vadym-belskyi-69b7202a7/', icon: 'linkedin' },
      { label: 'GitHub', href: 'https://github.com/Ks1neee', icon: 'github' },
    ],
  },
]

export const PRINCIPLES = [
  {
    title: 'Privacy-first',
    desc: 'User data is processed locally whenever possible. Files never leave your device.',
  },
  {
    title: 'No backend',
    desc: 'Every tool runs in the browser and keeps working offline once the page has loaded. There is no server behind them to go down, slow down or start charging.',
  },
  {
    title: 'No registration required',
    desc: 'Open a tool, use it, done. There are no accounts on this site — nothing to sign up for, nothing to log in to.',
  },
  {
    title: 'No ads, no tracking by default',
    desc: 'Analytics load only if you explicitly accept cookies via the consent banner.',
  },
  {
    title: 'Predictable behavior',
    desc: 'Tools do exactly what they claim — no surprises, no hidden operations.',
  },
  {
    title: 'Deterministic output',
    desc: 'The same input gives the same output, every time. A converter applies one rule to every row, pixel and tag — nothing is guessed, paraphrased or silently dropped. When a task needs judgement rather than a rule, an AI coding agent is the better fit, and the pages say so.',
  },
]

export const PROFILES = [
  {
    label: 'Project source on GitHub',
    href: 'https://github.com/ABECT-Group/devtools.abect.com__frontend',
    icon: 'github',
  },
]

export const FAQ = [
  {
    question: 'Is Abect Dev Tools completely free?',
    answer: 'Yes. Every tool — image converters, compressors, text and code converters, schema and meta tag generators, QR codes — is completely free, with no limits, no paywalls, no watermarks and no account.',
  },
  {
    question: 'Do my files get uploaded to any server?',
    answer: 'No. All processing happens entirely in your browser using the Canvas API and File API. Your files never leave your device. You can verify this by opening DevTools → Network tab while using any tool — no file transfer requests will appear. The tools also work offline after the page has loaded once.',
  },
  {
    question: 'Who built this and why?',
    answer: 'Abect Dev Tools was built by Roman Popovych and Belskyi Vadym — full-stack engineers from Ukraine. The project started in April 2026 after a frustrating afternoon converting client photos: the first tool was buried in ads and renamed every downloaded file to its own domain, the next had a 5-file free tier limit. The goal was a unified toolkit that works instantly, locally, and without any of those friction points.',
  },
  {
    question: 'How can I contribute a new tool?',
    answer: 'The project is open source. Contribution guidelines are defined in the repository — each tool must be browser-based, free, focused on a single task, and must not upload user data. Open an issue first if you are unsure whether a tool fits, then submit a pull request following the contribution guide.',
  },
  {
    question: 'What technologies power the tools?',
    answer: 'All tools use modern browser APIs with no third-party processing services. Core APIs: Canvas API for image transformations and exports, File API for reading files locally, Blob URL API for in-memory downloads, Web Crypto API for unique ID generation, and TypedArrays for binary file construction (ICO format). JSZip handles in-browser batch ZIP archives.',
  },
  {
    question: 'How can I verify that my files really are not uploaded?',
    answer: 'Open your browser DevTools, switch to the Network panel, and use any of the browser tools. No request carrying image or text data will appear — you will see the page assets load once and nothing after that. A stronger test: load the page, disconnect from the network entirely, and keep using the tool. It continues to work, because there is no server for it to reach.',
  },
  {
    question: 'Will the browser tools ever require an account or start charging?',
    answer: 'No. Every tool is free, account-free, and stays that way — there is no server cost behind them to recover, because they run on your own device. The only feature that ever needed an account was Lora, an AI assistant that called a paid AI API; it was retired on December 1, 2026, and the browser tools were never affected by it.',
  },
  {
    question: 'Why are the pages so fast even though this is a React site?',
    answer: 'Every page is prerendered to static HTML at build time. The server sends a fully formed document with all the text, headings and structured data already in it, so the browser paints immediately and search engines index the content without executing any JavaScript. React then hydrates on top to make the tool interactive. There is no server rendering at request time and no database query in the critical path.',
  },
  {
    question: 'Why is there no AI assistant on the site any more?',
    answer: 'There was one — Lora, a chat assistant for schema markup — from June to December 2026. It was retired on December 1, 2026 to keep the site focused on what it does best: free tools that run entirely in your browser. Accounts created for Lora are closed, and their stored data will be permanently deleted when its server is shut down; the Privacy Policy has the details. When an AI coding agent is the better choice and when a browser tool wins is covered on the Tools vs AI page.',
  },
  {
    question: 'Can I use the generated files commercially?',
    answer: 'Yes. Anything the tools produce — converted images, compressed files, favicon packages, meta tags, JSON-LD schema — is yours, with no attribution requirement, no watermark and no licence attached. The tools only transform files you already own; we never see them, so we could not claim anything over them even if we wanted to.',
  },
]
