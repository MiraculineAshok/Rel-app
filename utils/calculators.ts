import {
  HealthScoreResult,
  RelationshipStatus,
  RedFlagResult,
  RedFlag,
  ChatAnalysisResult,
  CompatibilityResult,
  Trigger,
  FutureForecast,
  ReadinessResult,
  PatchUpResult,
} from '@/types';

export function calculateHealthScore(answers: Record<string, number>): HealthScoreResult {
  const communication = (answers.communication || 50);
  const trust = (answers.trust || 50);
  const support = (answers.support || 50);
  const conflicts = 100 - (answers.conflicts || 50);
  const alignment = (answers.alignment || 50);
  const behavior = (answers.behavior || 50);
  const affection = (answers.affection || 50);

  const score = Math.round(
    (communication + trust + support + conflicts + alignment + behavior + affection) / 7
  );

  let status: RelationshipStatus = 'safe';
  let probability = 0;
  let message = '';

  if (score >= 70) {
    status = 'safe';
    probability = 100 - score;
    message = `Your relationship is healthy! Breakup probability is ${probability}% — keep nurturing your bond.`;
  } else if (score >= 40) {
    status = 'unstable';
    probability = 70 - score;
    message = `Your breakup probability is ${probability}% — some concerns detected, communication needed.`;
  } else {
    status = 'critical';
    probability = 100 - score;
    message = `Your breakup probability is ${probability}% — emotional distancing detected.`;
  }

  return {
    score,
    status,
    probability,
    message,
    breakdown: {
      communication,
      trust,
      support,
      conflicts,
      alignment,
      behavior,
      affection,
    },
  };
}

export function scanRedFlags(selectedFlags: string[]): RedFlagResult {
  const allFlags: RedFlag[] = [
    { id: 'hot-cold', name: 'Hot-cold behavior', severity: 'high', detected: selectedFlags.includes('hot-cold') },
    { id: 'calls-decreasing', name: 'Calls decreasing', severity: 'medium', detected: selectedFlags.includes('calls-decreasing') },
    { id: 'fights-increasing', name: 'Fights increasing', severity: 'high', detected: selectedFlags.includes('fights-increasing') },
    { id: 'secretive-social', name: 'Secretive social media behavior', severity: 'high', detected: selectedFlags.includes('secretive-social') },
    { id: 'too-busy', name: 'Suddenly "too busy"', severity: 'medium', detected: selectedFlags.includes('too-busy') },
    { id: 'celebrations-skipped', name: 'Celebrations skipped', severity: 'medium', detected: selectedFlags.includes('celebrations-skipped') },
    { id: 'comparisons', name: 'Comparisons & criticism', severity: 'high', detected: selectedFlags.includes('comparisons') },
    { id: 'avoiding-future', name: 'Avoiding conversations about future', severity: 'critical', detected: selectedFlags.includes('avoiding-future') },
  ];

  const detectedFlags = allFlags.filter(f => f.detected);
  const count = detectedFlags.length;
  
  const severityWeights = { low: 1, medium: 2, high: 3, critical: 5 };
  const severityScore = detectedFlags.reduce((sum, flag) => sum + severityWeights[flag.severity], 0);

  let timeframe = 'No immediate risk';
  if (severityScore >= 15) {
    timeframe = 'Within 1-2 weeks';
  } else if (severityScore >= 10) {
    timeframe = 'Within 1 month';
  } else if (severityScore >= 5) {
    timeframe = 'Within 2-3 months';
  }

  return {
    count,
    severityScore,
    flags: allFlags,
    timeframe,
  };
}

export function analyzeChatPattern(text: string): ChatAnalysisResult {
  const lowerText = text.toLowerCase();
  
  const dryReplies = (lowerText.match(/\b(hmm|k|ok|yeah|yep|nope|nah)\b/g) || []).length;
  const emotionalWords = (lowerText.match(/\b(love|miss|care|happy|excited|sorry|hurt|feel)\b/g) || []).length;
  const coldWords = (lowerText.match(/\b(fine|whatever|idc|idk|busy|later|tired)\b/g) || []).length;
  
  const ghostingProbability = Math.min(100, (dryReplies * 10 + coldWords * 5));
  const interestLevel = Math.max(0, 100 - ghostingProbability);
  
  let attachmentStyle: 'anxious' | 'avoidant' | 'secure' = 'secure';
  if (emotionalWords > coldWords * 2) {
    attachmentStyle = 'anxious';
  } else if (coldWords > emotionalWords * 2) {
    attachmentStyle = 'avoidant';
  }

  return {
    ghostingProbability,
    interestLevel,
    attachmentStyle,
    patterns: {
      responseDelay: 50,
      dryReplies,
      emotionalWords,
      coldWords,
    },
  };
}

export function calculateCompatibility(answers: Record<string, number>): CompatibilityResult {
  const percentage = Math.round(
    (answers.loveLanguages || 50 + answers.conflictStyle || 50 + answers.empathy || 50 + answers.boundaries || 50) / 4
  );

  const strengths: string[] = [];
  const weaknesses: string[] = [];

  if (answers.loveLanguages > 70) strengths.push('Strong love language alignment');
  else weaknesses.push('Different love languages');

  if (answers.conflictStyle > 70) strengths.push('Compatible conflict resolution');
  else weaknesses.push('Different conflict styles');

  if (answers.empathy > 70) strengths.push('High empathy levels');
  else weaknesses.push('Empathy gaps');

  const coupleType = percentage >= 70 ? 'Thriving Couple' : percentage >= 50 ? 'Working Couple' : 'Struggling Couple';

  return {
    percentage,
    strengths,
    weaknesses,
    coupleType,
  };
}

export function predictTriggers(answers: Record<string, number>): Trigger[] {
  const triggers: Trigger[] = [
    {
      id: 'time',
      name: 'Lack of time',
      probability: answers.timePriority || 0,
      explanation: 'Your partner seems to be prioritizing other aspects of life over the relationship.',
    },
    {
      id: 'trust',
      name: 'Trust breaches',
      probability: answers.trustIssues || 0,
      explanation: 'Trust issues and jealousy are creating distance between you two.',
    },
    {
      id: 'distance',
      name: 'Long distance strain',
      probability: answers.longDistance || 0,
      explanation: 'Physical distance is taking an emotional toll on the relationship.',
    },
    {
      id: 'burnout',
      name: 'Emotional burnout',
      probability: answers.emotionalBurnout || 0,
      explanation: 'One or both partners are experiencing emotional exhaustion.',
    },
    {
      id: 'values',
      name: 'Value mismatch',
      probability: answers.valueMismatch || 0,
      explanation: 'Fundamental differences in values and life goals are causing friction.',
    },
    {
      id: 'career',
      name: 'Career priorities',
      probability: answers.careerPriority || 0,
      explanation: 'Career ambitions are overshadowing relationship needs.',
    },
  ];

  return triggers
    .filter(t => t.probability > 0)
    .sort((a, b) => b.probability - a.probability)
    .slice(0, 3);
}

export function forecastFuture(answers: Record<string, number>): FutureForecast {
  const moodStability = answers.moodStability || 50;
  const effort = answers.effort || 50;
  const timeInvestment = answers.timeInvestment || 50;
  const disagreements = answers.disagreements || 50;

  const stabilityPercentage = Math.round((moodStability + effort + timeInvestment + (100 - disagreements)) / 4);
  const patchUpChance = Math.max(0, stabilityPercentage - 20);
  const majorFightChance = Math.min(100, 100 - stabilityPercentage + 20);
  const silentDistancingChance = Math.min(100, 100 - stabilityPercentage);

  return {
    patchUpChance,
    majorFightChance,
    silentDistancingChance,
    stabilityPercentage,
  };
}

export function calculateReadiness(answers: Record<string, boolean | number>): ReadinessResult {
  const mentallyReady = answers.mentallyReady === true;
  const emotionallyStrong = answers.emotionallyStrong === true;
  const stayingOutOfGuilt = answers.stayingOutOfGuilt === false;
  const preparedForHealing = answers.preparedForHealing === true;

  const score = [
    mentallyReady,
    emotionallyStrong,
    stayingOutOfGuilt,
    preparedForHealing,
  ].filter(Boolean).length * 25;

  const copingTips = [
    'Practice self-care daily',
    'Reach out to friends and family',
    'Consider therapy or counseling',
    'Focus on personal growth',
    'Give yourself time to heal',
  ];

  const safetyAdvice = [
    'Prioritize your mental health',
    'Set clear boundaries',
    'Seek professional help if needed',
    'Build a support network',
  ];

  return {
    score,
    mentallyReady,
    emotionallyStrong,
    stayingOutOfGuilt,
    preparedForHealing,
    copingTips,
    safetyAdvice,
  };
}

export function calculatePatchUp(factors: PatchUpResult['factors']): PatchUpResult {
  let probability = 50;

  if (factors.blocked) probability -= 30;
  if (factors.initiator === 'them') probability -= 10;
  if (factors.initiator === 'you') probability += 5;
  if (factors.lastConvoTone === 'positive') probability += 20;
  if (factors.lastConvoTone === 'negative') probability -= 20;
  if (factors.mutualFriends) probability += 10;
  if (factors.datingSomeone) probability -= 40;
  if (factors.watchingStories) probability += 15;

  probability = Math.max(0, Math.min(100, probability));

  let recommendation: 'wait' | 'message' | 'dont-contact' = 'wait';
  if (probability > 60 && !factors.blocked && !factors.datingSomeone) {
    recommendation = 'message';
  } else if (probability < 20 || factors.blocked || factors.datingSomeone) {
    recommendation = 'dont-contact';
  }

  return {
    probability,
    recommendation,
    factors,
  };
}

