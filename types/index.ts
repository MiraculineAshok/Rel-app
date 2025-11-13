export type CalculatorType = 
  | 'health-score'
  | 'red-flags'
  | 'patch-up'
  | 'readiness'
  | 'future-forecast'
  | 'timeline'
  | 'chat-analysis'
  | 'compatibility'
  | 'triggers';

export type RelationshipStatus = 'safe' | 'unstable' | 'critical';

export interface HealthScoreResult {
  score: number;
  status: RelationshipStatus;
  probability: number;
  message: string;
  breakdown: {
    communication: number;
    trust: number;
    support: number;
    conflicts: number;
    alignment: number;
    behavior: number;
    affection: number;
  };
}

export interface RedFlag {
  id: string;
  name: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  detected: boolean;
}

export interface RedFlagResult {
  count: number;
  severityScore: number;
  flags: RedFlag[];
  timeframe: string;
}

export interface TimelineEvent {
  id: string;
  date: Date;
  type: 'start' | 'fight' | 'trip' | 'promise' | 'turning-point' | 'change';
  description: string;
}

export interface TimelineResult {
  riskTrend: 'steady' | 'spiking' | 'volatile';
  nextConflictWindow: string;
  events: TimelineEvent[];
}

export interface ChatAnalysisResult {
  ghostingProbability: number;
  interestLevel: number;
  attachmentStyle: 'anxious' | 'avoidant' | 'secure';
  patterns: {
    responseDelay: number;
    dryReplies: number;
    emotionalWords: number;
    coldWords: number;
  };
}

export interface CompatibilityResult {
  percentage: number;
  strengths: string[];
  weaknesses: string[];
  coupleType: string;
}

export interface Trigger {
  id: string;
  name: string;
  probability: number;
  explanation: string;
}

export interface FutureForecast {
  patchUpChance: number;
  majorFightChance: number;
  silentDistancingChance: number;
  stabilityPercentage: number;
}

export interface ReadinessResult {
  score: number;
  mentallyReady: boolean;
  emotionallyStrong: boolean;
  stayingOutOfGuilt: boolean;
  preparedForHealing: boolean;
  copingTips: string[];
  safetyAdvice: string[];
}

export interface PatchUpResult {
  probability: number;
  recommendation: 'wait' | 'message' | 'dont-contact';
  factors: {
    blocked: boolean;
    initiator: 'you' | 'them' | 'mutual';
    lastConvoTone: 'positive' | 'neutral' | 'negative';
    mutualFriends: boolean;
    datingSomeone: boolean;
    watchingStories: boolean;
  };
}

export interface Assessment {
  id: string;
  type: CalculatorType;
  createdAt: Date;
  result: any;
  saved: boolean;
}

export interface User {
  id?: string;
  email?: string;
  isGuest: boolean;
  assessments: Assessment[];
}

