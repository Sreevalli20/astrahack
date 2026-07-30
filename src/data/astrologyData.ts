// src/data/astrologyData.ts
import { Astrologer, CommunityGuild, CommunityPost, CosmicQuest, DailyTransit, SynastryMatch, UserProfile } from "../types";

export const initialCurrentUser: UserProfile = {
  id: "usr_101",
  name: "Ananya Sharma",
  email: "ananya@astroverse.io",
  avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
  dob: "1999-10-28",
  tob: "14:30",
  pob: "Mumbai, India",
  sunSign: "Scorpio",
  moonSign: "Gemini",
  ascendantSign: "Aquarius",
  nakshatra: "Anuradha",
  element: "Water",
  bio: "Exploring cosmic patterns, design dynamics & planetary synastry ✨",
  karmaPoints: 1250,
  streakDays: 14,
  badgeLevel: "Celestial Voyager III",
  isPremium: true,
  tier: "AstroVerse Gold"
};

export const sampleAstrologers: Astrologer[] = [
  {
    id: "astro_1",
    name: "Acharya Vikramaditya",
    title: "Vedic & Palmistry Specialist",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
    rating: 4.9,
    reviewsCount: 3420,
    experienceYears: 18,
    languages: ["Hindi", "English", "Sanskrit"],
    specialities: ["Vedic Kundli", "Career Muhurat", "Gemstone Remedies"],
    perMinuteRate: 45,
    isLive: true,
    isBusy: false,
    bio: "Gold Medalist from Banaras Hindu University. 18+ years guiding business leaders and couples.",
    activeGuildName: "Vedic Wealth & Career Muhurat Circle"
  },
  {
    id: "astro_2",
    name: "Dr. Sunita Tarot & Astro",
    title: "Relationship Synastry & Tarot Master",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80",
    rating: 4.95,
    reviewsCount: 2890,
    experienceYears: 12,
    languages: ["English", "Hindi"],
    specialities: ["Love Synastry", "Twin Flame Analysis", "Tarot Readings"],
    perMinuteRate: 35,
    isLive: true,
    isBusy: true,
    bio: "Specialist in psychological astrology & partner synastry analysis.",
    activeGuildName: "Love, Soulmates & Twin Flames"
  },
  {
    id: "astro_3",
    name: "Pt. Rajesh Shastri",
    title: "Prashna Kundli & Prashna Vastu Expert",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80",
    rating: 4.85,
    reviewsCount: 1980,
    experienceYears: 15,
    languages: ["Hindi", "Gujarati"],
    specialities: ["Prashna Kundli", "Marriage Timing", "Health Horoscopes"],
    perMinuteRate: 30,
    isLive: false,
    isBusy: false,
    bio: "Deep expertise in spot Prashna queries without exact birth time."
  },
  {
    id: "astro_4",
    name: "Aira Western Astro",
    title: "Psychological & Evolutionary Astrologer",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80",
    rating: 4.92,
    reviewsCount: 1450,
    experienceYears: 9,
    languages: ["English"],
    specialities: ["Whole Sign Houses", "Transits & Progressions", "Astrocartography"],
    perMinuteRate: 40,
    isLive: true,
    isBusy: false,
    bio: "Blending Carl Jung's archetypes with Western Evolutionary Astrology."
  }
];

export const sampleGuilds: CommunityGuild[] = [
  {
    id: "gld_1",
    name: "Love, Soulmates & Twin Flames",
    category: "Love & Synastry",
    membersCount: 14200,
    hostAstrologer: "Dr. Sunita Tarot & Astro",
    hostAvatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80",
    description: "Discuss Venus-Mars synastry, 7th house transit influences, and deep soul connection dynamics.",
    isLiveAudioCircle: true,
    activeListenersCount: 384,
    bannerImage: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "gld_2",
    name: "Vedic Wealth & Career Muhurat Circle",
    category: "Career & Wealth",
    membersCount: 9800,
    hostAstrologer: "Acharya Vikramaditya",
    hostAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
    description: "Jupiter transits in 10th house, business launch dates, and Saturn karmic work lessons.",
    isLiveAudioCircle: true,
    activeListenersCount: 512,
    bannerImage: "https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "gld_3",
    name: "Founder & Co-Founder Synastry Hub",
    category: "Founder Synergies",
    membersCount: 4200,
    hostAstrologer: "Aira Western Astro",
    hostAvatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80",
    description: "Business equity partners, Mercury-Saturn communication aspects, and fundraising timing.",
    isLiveAudioCircle: false,
    bannerImage: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&auto=format&fit=crop&q=80"
  }
];

export const sampleSynastryMatches: SynastryMatch[] = [
  {
    id: "syn_1",
    partnerName: "Karan Malhotra",
    partnerAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
    partnerSunSign: "Cancer",
    partnerMoonSign: "Pisces",
    relationshipType: "Romantic",
    compatibilityScore: 92,
    harmonyTag: "Soulbound Water Trine",
    summary: "Scorpio Sun + Cancer Sun creates an effortless emotional current. Moon in Gemini & Pisces brings deep intuitive understanding balanced by lively intellectual conversation.",
    harmonyAspects: [
      "Sun Trine Sun: Natural warmth and deep unspoken empathy",
      "Venus Conjunction Mars: Strong physical & romantic magnetism",
      "Jupiter Trine Ascendant: Mutual growth and supportive energy"
    ],
    frictionAspects: [
      "Mercury Square Saturn: Requires gentle pacing during sensitive discussions"
    ]
  },
  {
    id: "syn_2",
    partnerName: "Priya Nair",
    partnerAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80",
    partnerSunSign: "Libra",
    partnerMoonSign: "Aquarius",
    relationshipType: "Best Friend",
    compatibilityScore: 88,
    harmonyTag: "Air & Water Resonance",
    summary: "Air-Water blend provides creative stimulation and non-judgmental support. Great for collaborative projects and long philosophical late-night chats.",
    harmonyAspects: [
      "Mercury Trine Mercury: Seamless verbal communication",
      "Sun Sextile Moon: High mutual respect"
    ],
    frictionAspects: [
      "Mars Opposition Mars: Friendly competitive banter"
    ]
  },
  {
    id: "syn_3",
    partnerName: "Vikram Mehta",
    partnerAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    partnerSunSign: "Capricorn",
    partnerMoonSign: "Taurus",
    relationshipType: "Co-Founder",
    compatibilityScore: 94,
    harmonyTag: "Strategic Powerhouse",
    summary: "Earth-Water fusion gives Scorpio vision concrete Capricorn execution. Ideal co-founder alignment for scaling complex projects under tight deadlines.",
    harmonyAspects: [
      "Saturn Sextile Mercury: Long-term operational discipline",
      "Jupiter Conjunction Midheaven: High growth & investor luck"
    ],
    frictionAspects: [
      "Sun Square Sun: Occasional stubbornness on strategic pivots"
    ]
  }
];

export const sampleDailyTransits: DailyTransit[] = [
  {
    id: "tr_1",
    date: "Today, July 30, 2026",
    headline: "Jupiter Trine Natal Sun: Unstoppable Confidence & Financial Clarity",
    vibeRating: "9.4/10",
    audioDuration: "1:45",
    audioScript: "Good morning Scorpio Voyager! Today Jupiter forms a benevolent 120-degree trine with your natal Sun. Expect unexpected alignment in professional proposals and high-value conversations. Trust your gut around 2:00 PM.",
    keyTransit: "Jupiter in Cancer 14° Trine Scorpio Sun 14°",
    moonPhase: "Waxing Crescent in Virgo (78% Illumination)",
    focusAreas: ["High-Impact Pitching", "Financial Planning", "Intuitive Design Work"],
    cautionNote: "Avoid rushing contract signatures between 4:15 PM and 5:00 PM during Rahu Kaal."
  }
];

export const sampleCommunityPosts: CommunityPost[] = [
  {
    id: "post_1",
    authorName: "Riya Verma",
    authorAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    authorSign: "Scorpio",
    timestamp: "25 mins ago",
    content: "The Jupiter trine today is NO JOKE! Just closed a major design contract right at 2:15 PM exact aspect time! Has anyone else felt this sudden wave of optimism? ✨ Jupiter in Cancer hits different!",
    likesCount: 142,
    commentsCount: 28,
    tag: "Daily Transit"
  },
  {
    id: "post_2",
    authorName: "Dr. Sunita Tarot",
    authorAvatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80",
    authorSign: "Pisces",
    timestamp: "1 hour ago",
    content: "Reminder for all water signs (Cancer, Scorpio, Pisces): Venus enters 7th house tomorrow. Check your Synastry Radar on AstroVerse—soulmate compatibility triggers will be heightened for the next 14 days!",
    likesCount: 389,
    commentsCount: 64,
    tag: "Astrologer Insight",
    isAstrologerVerified: true
  }
];

export const sampleQuests: CosmicQuest[] = [
  {
    id: "q_1",
    title: "Morning Transit Meditation",
    description: "Listen to today's 1-minute audio transit guidance",
    rewardKarma: 50,
    progress: 1,
    maxProgress: 1,
    isCompleted: true
  },
  {
    id: "q_2",
    title: "Synastry Radar Explorer",
    description: "Calculate compatibility with 1 friend or partner today",
    rewardKarma: 100,
    progress: 1,
    maxProgress: 1,
    isCompleted: true
  },
  {
    id: "q_3",
    title: "Share Your Cosmic Vibe Card",
    description: "Export & share your daily vibe card on Instagram or WhatsApp",
    rewardKarma: 150,
    progress: 0,
    maxProgress: 1,
    isCompleted: false
  },
  {
    id: "q_4",
    title: "Guild Participant",
    description: "Join an AstroVerse Guild live audio circle for at least 5 minutes",
    rewardKarma: 200,
    progress: 0,
    maxProgress: 1,
    isCompleted: false
  }
];
