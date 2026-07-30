// src/types.ts

export type ZodiacSign = 
  | "Aries" | "Taurus" | "Gemini" | "Cancer" 
  | "Leo" | "Virgo" | "Libra" | "Scorpio" 
  | "Sagittarius" | "Capricorn" | "Aquarius" | "Pisces";

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar: string;
  dob: string;
  tob: string;
  pob: string;
  sunSign: ZodiacSign;
  moonSign: ZodiacSign;
  ascendantSign: ZodiacSign;
  nakshatra?: string;
  element: "Fire" | "Earth" | "Air" | "Water";
  bio: string;
  karmaPoints: number;
  streakDays: number;
  badgeLevel: string;
  isPremium: boolean;
  tier: "Free" | "AstroVerse Gold" | "AstroVerse Cosmic Diamond";
}

export interface PlanetaryPlacement {
  planet: string;
  sign: ZodiacSign;
  house: number;
  degree: string;
  isRetrograde?: boolean;
}

export interface SynastryMatch {
  id: string;
  partnerName: string;
  partnerAvatar: string;
  partnerSunSign: ZodiacSign;
  partnerMoonSign: ZodiacSign;
  relationshipType: "Romantic" | "Business Partner" | "Best Friend" | "Co-Founder";
  compatibilityScore: number;
  harmonyTag: string;
  summary: string;
  harmonyAspects: string[];
  frictionAspects: string[];
}

export interface DailyTransit {
  id: string;
  date: string;
  headline: string;
  vibeRating: string;
  audioDuration: string;
  audioScript: string;
  keyTransit: string;
  moonPhase: string;
  focusAreas: string[];
  cautionNote: string;
}

export interface Astrologer {
  id: string;
  name: string;
  title: string;
  avatar: string;
  rating: number;
  reviewsCount: number;
  experienceYears: number;
  languages: string[];
  specialities: string[];
  perMinuteRate: number;
  isLive: boolean;
  isBusy: boolean;
  bio: string;
  activeGuildName?: string;
}

export interface CommunityGuild {
  id: string;
  name: string;
  category: "Love & Synastry" | "Career & Wealth" | "Vedic Jyotish" | "Tarot & Intuition" | "Founder Synergies";
  membersCount: number;
  hostAstrologer: string;
  hostAvatar: string;
  description: string;
  isLiveAudioCircle: boolean;
  activeListenersCount?: number;
  bannerImage: string;
}

export interface CommunityPost {
  id: string;
  authorName: string;
  authorAvatar: string;
  authorSign: ZodiacSign;
  timestamp: string;
  content: string;
  likesCount: number;
  commentsCount: number;
  tag: string;
  isAstrologerVerified?: boolean;
}

export interface CosmicQuest {
  id: string;
  title: string;
  description: string;
  rewardKarma: number;
  progress: number;
  maxProgress: number;
  isCompleted: boolean;
}

export interface ProductScreenInfo {
  id: string;
  name: string;
  purpose: string;
  components: string[];
  psychology: string;
}

// Strategic Hackathon Data Types
export interface CompetitorComparison {
  feature: string;
  astroLive: string;
  astroTalk: string;
  instaAstro: string;
  astroSage: string;
  astroVerseAdvantage: string;
}

export interface IdeaScoring {
  id: number;
  title: string;
  description: string;
  innovation: number;
  businessValue: number;
  feasibility: number;
  virality: number;
  revenuePotential: number;
  winningPotential: number;
  totalScore: number;
  isWinner?: boolean;
}

export interface Persona {
  name: string;
  age: number;
  role: string;
  goals: string[];
  problems: string[];
  motivation: string;
  behavior: string;
  avatar: string;
}

export interface PitchSlide {
  slideNumber: number;
  title: string;
  subtitle: string;
  keyBulletPoints: string[];
  speakerNotes: string;
  visualGraphic: string;
}

export interface JudgeAttackDefense {
  id: string;
  category: "Business Model" | "Defensibility" | "Technical Feasibility" | "User Adoption";
  attackObjection: string;
  strictJudgeTone: string;
  winningDefense: string;
  strategicPivotDetails: string;
}
