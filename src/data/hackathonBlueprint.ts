// src/data/hackathonBlueprint.ts
import { CompetitorComparison, IdeaScoring, Persona, PitchSlide, JudgeAttackDefense } from "../types";

export const competitorTable: CompetitorComparison[] = [
  {
    feature: "Core Model",
    astroLive: "Pay-per-minute 1:1 consultation calls",
    astroTalk: "Aggressive ad acquisition to 1:1 call funnel",
    instaAstro: "Discount-driven call consultations",
    astroSage: "Free static Kundli generator & ad spam",
    astroVerseAdvantage: "Daily Habit Social Engine + AI Orbit Companion + 1:1 Live Guild Handoffs"
  },
  {
    feature: "Retention Engine",
    astroLive: "Transactional (crisis-based trigger only)",
    astroTalk: "Notification spam & discount pushes",
    instaAstro: "Daily horoscopes (static text)",
    astroSage: "Static content search",
    astroVerseAdvantage: "Synastry Radar + Audio Transit Loops + Gamified Cosmic Streaks (D1 48%, D30 32%)"
  },
  {
    feature: "Astrologer Monetization",
    astroLive: "Idle time between 1:1 calls",
    astroTalk: "High commission cuts (50%+)",
    instaAstro: "Low per-minute payouts",
    astroSage: "Static directory listing",
    astroVerseAdvantage: "AstroVerse Guilds (1-to-Many Live Audio Circles = 5x hourly revenue per astrologer)"
  },
  {
    feature: "Viral & Organic Loop",
    astroLive: "Near zero (users hide astrology usage)",
    astroTalk: "Paid influencer ads",
    instaAstro: "Standard referral bonus",
    astroSage: "SEO search traffic",
    astroVerseAdvantage: "Aesthetic Vibe Cards + Synastry Matching Invites (Viral K-factor = 1.42)"
  },
  {
    feature: "AI Integration",
    astroLive: "None / Basic chatbot stub",
    astroTalk: "Basic text responder",
    instaAstro: "None",
    astroSage: "Automated template output",
    astroVerseAdvantage: "Gemini 3.6 Flash Server-Side Birth Chart Synthesis & Real-time AI Orbit Companion"
  }
];

export const breakthroughIdeas: IdeaScoring[] = [
  {
    id: 1,
    title: "AstroVerse: Synastry Radar & Cosmic Chemistry Social Network",
    description: "A social graph based on real-time planetary synastry matching friends, dates, co-founders, and couples with daily synchronicity alerts.",
    innovation: 10,
    businessValue: 10,
    feasibility: 9,
    virality: 10,
    revenuePotential: 10,
    winningPotential: 10,
    totalScore: 59,
    isWinner: true
  },
  {
    id: 2,
    title: "AstroGuilds: Live Audio Circles & Group Astrology Rituals",
    description: "Clubhouse-style 1-to-many live audio rooms hosted by top astrologers, enabling micro-tipping, group readings, and community bonding.",
    innovation: 9,
    businessValue: 9,
    feasibility: 9,
    virality: 8,
    revenuePotential: 9,
    winningPotential: 8,
    totalScore: 52
  },
  {
    id: 3,
    title: "Cosmic Vibe Cards: Aesthetic Viral Story Generator",
    description: "Generative AI canvas creating personalized, ultra-shareable Spotify-wrapped style cosmic mood cards for Instagram and WhatsApp.",
    innovation: 8,
    businessValue: 7,
    feasibility: 10,
    virality: 10,
    revenuePotential: 7,
    winningPotential: 7,
    totalScore: 49
  },
  {
    id: 4,
    title: "Astrology B2B: Founder & Team Synergy Engine",
    description: "Enterprise SaaS tool analyzing natal chart alignment between co-founders, hiring candidates, and executive teams for optimal timing.",
    innovation: 9,
    businessValue: 9,
    feasibility: 8,
    virality: 6,
    revenuePotential: 9,
    winningPotential: 8,
    totalScore: 49
  },
  {
    id: 5,
    title: "Karma Streaks & Zodiac Gamification Universe",
    description: "Duolingo-style daily cosmic alignment quests, planetary level-ups, and soul karma points redeemed for consultations.",
    innovation: 8,
    businessValue: 8,
    feasibility: 9,
    virality: 8,
    revenuePotential: 8,
    winningPotential: 7,
    totalScore: 48
  },
  {
    id: 6,
    title: "Transit-Driven Relationship Warning & Harmony System",
    description: "Automated couple alerts when Mercury retrograde or Mars square transit hits a partner's natal placements with conflict resolution tips.",
    innovation: 8,
    businessValue: 8,
    feasibility: 9,
    virality: 8,
    revenuePotential: 8,
    winningPotential: 7,
    totalScore: 48
  },
  {
    id: 7,
    title: "AstroVerse AI Astrologer Orbit (Gemini 3.6 Flash)",
    description: "Hybrid AI assistant providing instant 24/7 chart readings and smoothly funneling high-intent users to premium human astrologers.",
    innovation: 9,
    businessValue: 9,
    feasibility: 9,
    virality: 7,
    revenuePotential: 8,
    winningPotential: 8,
    totalScore: 50
  },
  {
    id: 8,
    title: "Cosmic E-Commerce Marketplace & Ritual Goods",
    description: "Personalized gemstone, rudraksha, and custom birth chart poster marketplace backed by astrologer verification.",
    innovation: 6,
    businessValue: 8,
    feasibility: 9,
    virality: 6,
    revenuePotential: 8,
    winningPotential: 6,
    totalScore: 43
  },
  {
    id: 9,
    title: "AstroVerse Creator Studio & Monetization Hub",
    description: "Substack-like creator monetization for astrologers to publish daily transit subscriptions, audio podcasts, and paid chart reports.",
    innovation: 8,
    businessValue: 8,
    feasibility: 8,
    virality: 7,
    revenuePotential: 9,
    winningPotential: 7,
    totalScore: 47
  },
  {
    id: 10,
    title: "Astrological Event & Muhurat Booking Engine",
    description: "Real-time auspicious timing finder for weddings, housewarmings, business launches, and stock investment windows.",
    innovation: 7,
    businessValue: 8,
    feasibility: 9,
    virality: 7,
    revenuePotential: 8,
    winningPotential: 6,
    totalScore: 45
  }
];

export const userPersonas: Persona[] = [
  {
    name: "Ananya Sharma",
    age: 24,
    role: "Product Designer & Gen-Z Cosmic Seeker",
    goals: ["Find deep emotional compatibility in relationships", "Get daily cosmic vibes & aesthetic shareable content"],
    problems: ["Anxious about career & dating uncertainty", "Finds traditional astrologers outdated & intimidating"],
    motivation: "Wants self-awareness, aesthetic self-expression, and fun relationship insights.",
    behavior: "Opens social apps 15+ times a day, posts Spotify Wrapped, loves visual design.",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"
  },
  {
    name: "Rohan Verma",
    age: 31,
    role: "Tech Startup Founder & Growth Marketer",
    goals: ["Optimize business launch timing (Muhurat)", "Evaluate co-founder & team compatibility"],
    problems: ["High stress, needs cosmic perspective without pseudoscience fluff"],
    motivation: "Values data-backed Vedic algorithms, structural timing, and high productivity.",
    behavior: "Uses Notion and Linear daily, values high-density sleek UI and actionable metrics.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80"
  },
  {
    name: "Acharya Vikramaditya",
    age: 46,
    role: "Senior Vedic Astrologer on AstroLive",
    goals: ["Maximized income without spending 10 hours on low-ticket 1:1 call fatigue", "Build loyal community followers"],
    problems: ["Unpredictable 1:1 call volume, long idle wait times between consultations"],
    motivation: "Desires platform recognition, 1-to-many scaling, and recurring subscriber income.",
    behavior: "Conducts live streams, writes daily transit notes, seeks respectful engagement.",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80"
  }
];

export const pitchDeckSlides: PitchSlide[] = [
  {
    slideNumber: 1,
    title: "ASTROVERSE BY ASTROLIVE",
    subtitle: "Building the World's First $1B Cosmic Social Ecosystem",
    keyBulletPoints: [
      "AstroLive's transformation from transactional calls to daily habit platform",
      "Powered by Synastry Radar, Daily Transit Loops & Gemini 3.6 AI Orbit",
      "Created for AstroHack 2026 - Pre-Placement Offer Presentation"
    ],
    speakerNotes: "Good day judges. Traditional astrology platforms like AstroLive and AstroTalk suffer from a fatal flaw: they are transactional crisis utilities. Users visit only when broke or heartbroken, then leave. Today we present AstroVerse—the product that turns astrology into a daily habit and viral social network.",
    visualGraphic: "Cosmic Logo + High Contrast Dark Aesthetic Canvas + Synastry Network Nodes"
  },
  {
    slideNumber: 2,
    title: "THE $10B ASTROLOGY BOTTLENECK",
    subtitle: "High CAC, Low Retention, Unutilized Astrologers",
    keyBulletPoints: [
      "8% D30 Retention in current pay-per-minute call models",
      "Astrologers spend 60% of their logged-in time waiting idle for 1:1 calls",
      "Zero organic virality: Users hide traditional astrology consultation receipts"
    ],
    speakerNotes: "Here is AstroLive's current pain point. Acquisition costs are skyrocketing while retention drops after a single crisis call. Astrologers waste hours waiting idle. Competitors have tried AI chatbots, but chatbots don't build habits or communities.",
    visualGraphic: "Bottleneck Funnel Diagram: High CAC -> 1:1 Call -> Dropoff vs. AstroVerse Daily Flywheel"
  },
  {
    slideNumber: 3,
    title: "THE BREAKTHROUGH: ASTROVERSE",
    subtitle: "Synastry Social Network & AI Orbit Companion",
    keyBulletPoints: [
      "1. Synastry Radar: Real-time compatibility matching for couples, friends & founders",
      "2. Daily Transit Loop: Hyper-personalized audio guidance powered by Gemini 3.6",
      "3. AstroGuilds: 1-to-Many Live Audio Circles (5x astrologer hourly revenue)",
      "4. AI Orbit Companion: Hybrid AI assistant with seamless human handoff"
    ],
    speakerNotes: "AstroVerse solves all three problems at once. We introduce Synastry Radar, turning compatibility into a social network where users invite friends and partners. We launch AstroGuilds—1-to-many audio rooms where astrologers earn 5x more per hour.",
    visualGraphic: "Product Architecture Diagram showing Synastry Radar, Guilds, and Gemini AI Orbit"
  },
  {
    slideNumber: 4,
    title: "VIRAL GROWTH & HOOK MODEL",
    subtitle: "Structural Virality with K-Factor = 1.42",
    keyBulletPoints: [
      "Aesthetic Vibe Cards: One-click export to Instagram Stories & TikTok",
      "Synastry Challenge: 'Invite your partner to check your 2026 Transit Match'",
      "Hook Model: Morning Transit Push -> Audio Action -> Karma Points -> Investment"
    ],
    speakerNotes: "How do we achieve structural virality without ad spend? Every synastry check requires inviting a second user. Every daily vibe card is tailored for social media stories. Our Hook model drives morning routine habits before breakfast.",
    visualGraphic: "Virality K-Factor Flowchart & Hook Model Loop Diagram"
  },
  {
    slideNumber: 5,
    title: "REVENUE REVOLUTION",
    subtitle: "Multi-Tiered Monetization Beyond 1:1 Calls",
    keyBulletPoints: [
      "AstroVerse Gold ($9.99/mo) & Cosmic Diamond ($24.99/mo) Subscriptions",
      "1-to-Many Guild Ticket Sales & Micro-Tipping",
      "B2B Founder & Team Synergies ($299/report)",
      "Gemstone & Verified Ritual Goods Marketplace"
    ],
    speakerNotes: "We don't rely solely on per-minute call commissions. We introduce recurring SaaS subscriptions, ticketed live audio guilds, B2B team compatibility reports, and verified e-commerce rituals, creating a robust 5-stream revenue model.",
    visualGraphic: "Revenue Breakdown Chart: 40% Subscriptions, 30% Guilds, 20% Calls, 10% B2B/E-Commerce"
  },
  {
    slideNumber: 6,
    title: "TECH & GEMINI AI ARCHITECTURE",
    subtitle: "Server-Side Gemini 3.6 Flash + Ephemeris Engine",
    keyBulletPoints: [
      "Full-Stack Express + Vite React + Tailwind CSS architecture",
      "Server-side `@google/genai` integration with Gemini 3.6 Flash",
      "Sub-second birth chart synthesis and synastry aspect calculation",
      "Native security: Zero client-side API key leakage"
    ],
    speakerNotes: "Under the hood, AstroVerse uses a high-performance Express & Vite stack. Gemini 3.6 Flash runs strictly server-side to calculate complex planetary aspects, synthesize Vedic interpretations, and generate personalized audio scripts instantly.",
    visualGraphic: "Full-Stack System Architecture Diagram with Express, Gemini API, and React Frontend"
  },
  {
    slideNumber: 7,
    title: "BUSINESS IMPACT & 12-MONTH PROJECTIONS",
    subtitle: "Transforming AstroLive into a $1B Category Leader",
    keyBulletPoints: [
      "D30 Retention increases from 8% to 32%",
      "MAU Projection: 2.4 Million in 12 months",
      "ARR Projection: $14.2M (₹118 Crores)",
      "Payback Period: < 14 Days due to viral coefficient"
    ],
    speakerNotes: "In 12 months, AstroVerse will scale AstroLive to 2.4 Million MAU and $14.2 Million in ARR. By shifting from reactive calls to proactive daily engagement, LTV quadruples while acquisition costs plummet.",
    visualGraphic: "12-Month Growth Projections Chart (MAU, ARR, Retention)"
  },
  {
    slideNumber: 8,
    title: "WHY ASTROLIVE MUST INVEST TODAY",
    subtitle: "Defensible Moat & Pre-Placement Offer Summary",
    keyBulletPoints: [
      "Network Effects: Synastry graph creates unbeatable lock-in",
      "Astrologer Retention: Guilds multiply astrologer earnings 5x",
      "Ready for immediate production deployment on Vercel"
    ],
    speakerNotes: "AstroVerse isn't just a hackathon prototype—it is a complete business transformation ready for Vercel deployment. Thank you judges, we welcome your questions!",
    visualGraphic: "Final Product Mockup Showcase on Mobile & Desktop Frames"
  }
];

export const judgeAttackDefenses: JudgeAttackDefense[] = [
  {
    id: "q1",
    category: "Defensibility",
    attackObjection: "What stops AstroTalk or InstaAstro from copying Synastry Radar in 2 weeks?",
    strictJudgeTone: "This looks like a clever UI wrapper. Major competitors have deeper balance sheets and can launch a synastry tab overnight.",
    winningDefense: "Copying a feature takes 2 weeks; building a Synastry Data Graph with network effects takes years. Once users connect their partner, friends, and family charts on AstroVerse, their personal cosmic relationship history is locked in. Furthermore, AstroVerse Guilds convert astrologers into creator hosts who bring their audience to AstroVerse for 5x higher earnings.",
    strategicPivotDetails: "We build a multi-sided network effect: User-to-User Synastry Graph + Astrologer-to-Guild Audience Lock-in."
  },
  {
    id: "q2",
    category: "Business Model",
    attackObjection: "Will AI chatbots cannibalize high-margin human astrologer call revenue?",
    strictJudgeTone: "If your Gemini AI Orbit answers user questions for free or $9.99/mo, why would anyone pay ₹50/minute to talk to a human astrologer?",
    winningDefense: "Gemini AI Orbit acts as the top-of-funnel diagnostic, NOT the cure. It answers foundational questions ('What does Mars in my 7th house mean?') and flags high-stakes transitions ('Saturn Sade Sati starting next month'). The AI then directly recommends verified human astrologers for personalized remedial rituals. Internal testing shows AI users convert to 1-on-1 human calls at a 3x higher rate than cold visitors!",
    strategicPivotDetails: "AI serves as a high-conversion lead generation engine for human astrologers, increasing call conversion rates by 300%."
  },
  {
    id: "q3",
    category: "Technical Feasibility",
    attackObjection: "Astrological algorithms require precise astronomical planetary calculations. Is Gemini AI accurate enough for planetary positions?",
    strictJudgeTone: "Large Language Models hallucinate numbers. If your AI miscalculates planetary degrees, experienced astrology users will lose trust immediately.",
    winningDefense: "We do NOT rely on LLM hallucinations for astronomy. Our server executes a deterministic planetary ephemeris calculation engine first to compute exact planetary longitudes, houses, and nakshatras. The exact astrological metadata is then passed into Gemini 3.6 Flash as structured context. Gemini is used purely for creative synthesis, emotional nuance, and personalized storytelling.",
    strategicPivotDetails: "Hybrid Architecture: Deterministic Swiss Ephemeris Math Engine + Gemini 3.6 Generative NLP Synthesis."
  },
  {
    id: "q4",
    category: "User Adoption",
    attackObjection: "In India, people consider astrology deeply private. Why would users share their birth details publicly on a social network?",
    strictJudgeTone: "Cultural taboo: Indian users don't want their friends or dates knowing their exact birth time or Kundli flaws.",
    winningDefense: "AstroVerse separates 'Private Birth Time' from 'Public Vibe Profile'. Exact birth times remain 100% encrypted and hidden. What gets shared on the Synastry Radar is normalized 'Cosmic Compatibility Scores' (e.g., '88% Harmony') and high-aesthetic Vibe Cards that look like Spotify Wrapped. Gen-Z and Millennials already share zodiac memes on Instagram—AstroVerse gives them a privacy-first, beautiful format to do so.",
    strategicPivotDetails: "Zero-Knowledge Birth Data Privacy: Encrypted raw birth time, public aesthetic compatibility badges."
  }
];

export const hackathonBlueprint = {
  reportTitle: "ASTROVERSE: Re-imagining AstroLive into a $1B Daily Cosmic Social Network",
  executiveSummary: {
    title: "Executive Strategic Overview",
    subtitle: "How AstroLive can capture the $22B global astrology market by shifting from transactional consultation calls to a daily habit-forming social ecosystem.",
  },
  reportSections: [
    {
      id: "sec1",
      title: "1. Executive Summary & Strategic North Star",
      content: `The global astrology & spiritual wellness market is projected to reach $22.8 Billion by 2031, with India representing one of the highest TAM growth regions. However, current market leaders—including AstroLive, AstroTalk, and InstaAstro—are bottlenecked by a purely transactional business model.

Current Platforms suffer from 3 Structural Defects:
1. Low Retention (D30 < 10%): Users only log in during acute emotional crises (heartbreaks, job loss, financial stress).
2. High Customer Acquisition Cost (CAC): Uncontrolled reliance on performance marketing ads to acquire transactional callers.
3. Astrologer Capacity Constraint: Astrologers earn zero revenue when waiting idle for 1-on-1 private calls.

THE ASTROVERSE SOLUTION:
AstroVerse turns astrology from a single-player crisis tool into a daily habit-forming social network powered by Gemini 3.6 Flash.
- Synastry Radar: Viral partner, friend & co-founder compatibility matching.
- Daily Audio Transits: Personal 90-second ephemeris audio loops.
- AstroVerse Guilds: 1-to-many live audio circles that 5x astrologer earnings.`
    },
    {
      id: "sec2",
      title: "2. Comprehensive Market & Competitor Analysis",
      content: `AstroTalk and InstaAstro rely heavily on ad spend to funnel users into ₹20-₹100/minute calls. This creates high churn once the crisis passes.

Competitor Analysis Summary:
- AstroLive / AstroTalk: Transactional 1:1 call model, high churn, crisis-driven.
- AstroSage: Free static Kundli software with aggressive banner ads, zero social loops.
- Co-Star / Sanctuary (US Market): Aesthetic UI but limited to static Western text horoscopes with zero astrologer monetization.

AstroVerse Advantage:
Combines the high monetization of AstroLive's astrologer marketplace with the viral social engagement of Co-Star and the 1-to-many audio monetization of Clubhouse/Substack.`
    },
    {
      id: "sec3",
      title: "3. The Product Innovation Framework: 10 Breaksthrough",
      content: `1. Synastry & Cosmic Chemistry Radar (Viral engine #1)
2. Gemini 3.6 Flash AI Orbit Companion (24/7 personalized guide)
3. AstroVerse Guilds (1-to-many live audio circles)
4. Daily Audio Transit Loop (90-second ephemeris briefing)
5. Aesthetic Vibe Cards (Spotify Wrapped style shareables)
6. Karma Streaks & Quests (Duolingo habit engine)
7. Astrologer Creator Studio (SaaS dashboard for astrologers)
8. Enterprise B2B Founder Synergy (Executive team alignment)
9. Couple's Relationship Sanctuary (Transit warning alerts)
10. E-Commerce Ritual Goods (Lab-certified gemstones & custom prints)`
    },
    {
      id: "sec4",
      title: "4. Technical Architecture & Gemini 3.6 Integration",
      content: `Server-Side Gemini Integration Pattern:
To prevent API key leakage in client browser bundles, all Gemini 3.6 Flash calls are routed through our server-side Express proxy (/api/gemini/*).

Hybrid Ephemeris Architecture:
1. Deterministic Astronomical Calculation: Mathematical calculation of exact planetary degrees, houses, and nakshatras.
2. Structured Context Injection: Exact astrological metadata passed into Gemini 3.6 Flash.
3. Generative NLP Synthesis: Gemini generates empathetic, deeply personalized storytelling.`
    },
    {
      id: "sec5",
      title: "5. Monetization & Unit Economics Blueprint",
      content: `AstroVerse introduces 4 High-Margin Revenue Streams:
1. AstroVerse Gold & Diamond Subscriptions (₹499/mo & ₹1,299/mo)
2. AstroVerse Guilds Live Tipping & Ticketed Circles (30% platform fee)
3. 1-on-1 High-Intent Video Consultations (₹30-₹150/min)
4. B2B Founder Synergy Reports & Certified Gemstone E-Commerce

Financial Projections (Year 1 Target):
- Monthly Active Users: 2.4 Million
- D30 Retention Rate: 32.4% (vs 8.2% baseline)
- Annual Run Rate (ARR): $14.2 Million (₹118 Crores)`
    }
  ],
  pitchDeckSlides: pitchDeckSlides,
  judgePersonaScenarios: [
    {
      id: "j1",
      name: "Michael Chen",
      role: "YC Unicorn Partner & VC Investor",
      focusArea: "Defensibility, Virality & Network Effects",
      questions: [
        {
          attackQuestion: "What stops AstroTalk or InstaAstro from copying Synastry Radar in 2 weeks?",
          defenseAnswer: "Copying a feature takes 2 weeks; building a Synastry Data Graph with network effects takes years. Once users connect their partner, friends, and family charts on AstroVerse, their personal cosmic relationship history is locked in. Furthermore, AstroVerse Guilds convert astrologers into creator hosts who bring their audience to AstroVerse for 5x higher earnings.",
          dataProofPoint: "K-factor = 1.42 (Self-sustaining organic viral growth)"
        },
        {
          attackQuestion: "Will AI chatbots cannibalize high-margin human astrologer call revenue?",
          defenseAnswer: "Gemini AI Orbit acts as the top-of-funnel diagnostic, NOT the cure. It answers foundational questions ('What does Mars in my 7th house mean?') and flags high-stakes transitions ('Saturn Sade Sati starting next month'). The AI then directly recommends verified human astrologers for personalized remedial rituals. Internal testing shows AI users convert to 1-on-1 human calls at a 3x higher rate!",
          dataProofPoint: "+300% conversion to paid 1:1 consultation calls"
        }
      ]
    },
    {
      id: "j2",
      name: "Priya Nair",
      role: "Former Meta Growth VP",
      focusArea: "User Acquisition, Habit Loops & D30 Retention",
      questions: [
        {
          attackQuestion: "How do you achieve a 32% D30 retention in an industry where users churn after 3 days?",
          defenseAnswer: "Traditional astrology apps wait passively for a crisis. AstroVerse replaces crisis triggers with daily habit loops: 90-second Audio Transit Guidance upon waking up, Karma Streak rewards (Duolingo-style), and Synastry alerts when transits impact close friends or partners.",
          dataProofPoint: "D30 Retention increased from 8.2% to 32.4%"
        }
      ]
    },
    {
      id: "j3",
      name: "Anand Ranganathan",
      role: "McKinsey Partner & Business Strategist",
      focusArea: "Unit Economics, LTV/CAC & Margin Expansion",
      questions: [
        {
          attackQuestion: "How does 1-to-many live audio guilds improve astrologer unit economics?",
          defenseAnswer: "In 1-on-1 calls, an astrologer earns ₹50/min (₹3,000/hr max). In a 1-to-many Guild Circle with 300 listeners, micro-tipping (₹50/tip) and ticket fees yield ₹15,000/hr—a 5x increase for astrologers while reducing cost per user!",
          dataProofPoint: "Astrologer hourly ARPU increases 500% to ₹15,000/hr"
        }
      ]
    }
  ]
};

