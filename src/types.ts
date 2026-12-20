export type DisciplineTrack = 'grammar' | 'math' | 'logic';

export type ActId =
  // Grammar Track (The Basics of Language)
  | 'g1_sentence'
  | 'g2_parts'
  | 'g3_tenses'
  | 'g4_punctuation'
  // Math Track (The Basics of Numbers & Algebra)
  | 'm1_cut'
  | 'm2_unrolling'
  | 'm3_triple_lens'
  | 'm4_balance'
  // Logic Track (The Basics of Reasoning)
  | 'l1_binary'
  | 'l2_cause_effect';

export interface VisualContrast {
  badExample: string;
  badTag: string;
  badReason: string;
  goodExample: string;
  goodTag: string;
  goodReason: string;
}

export interface SchematicNode {
  label: string;
  role: string;
  badge: string;
  symbol: string;
  color: string;
}

export interface VisualBlueprint {
  headline: string;
  formula: string;
  nodes: SchematicNode[];
  contrast: VisualContrast;
  rulePunch: string;
}

export interface ProgressiveHint {
  stepNumber: number;
  title: string;
  content: string;
}

export interface PracticeChallenge {
  id: string;
  question: string;
  options: {
    id: string;
    text: string;
    isCorrect: boolean;
    explanation: string;
  }[];
  hint?: string;
  hints?: ProgressiveHint[];
}

export type MasteryLevel = 'unstarted' | 'practiced' | 'level_1' | 'mastered';

export interface UnitTestConfig {
  unitId: DisciplineTrack;
  unitTitle: string;
  unitNumber: string;
  challenges: PracticeChallenge[];
}

export interface ActModule {
  id: ActId;
  track: DisciplineTrack;
  actNumber: string;
  title: string;
  subtitle: string;
  learningOutcome: string;
  estimatedMinutes: number;
  corePrinciple: string;
  tags: string[];
  blueprint: VisualBlueprint;
  practice: PracticeChallenge[];
}

