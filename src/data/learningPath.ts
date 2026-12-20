import type { ConceptId } from '../components/learning/ConceptRoom';

export type LearningLevel = 'foundation' | 'practice' | 'transfer';

export interface LearningConcept {
  id: ConceptId;
  order: number;
  subject: string;
  title: string;
  level: LearningLevel;
  outcome: string;
  estimatedMinutes: number;
}

export const LEARNING_PATH: LearningConcept[] = [
  { id: 'fractions', order: 1, subject: 'Math', title: 'Fractions & number sense', level: 'foundation', outcome: 'Compare, rename, and place parts of a whole.', estimatedMinutes: 12 },
  { id: 'grammar', order: 2, subject: 'English', title: 'Clear sentences', level: 'foundation', outcome: 'Build, describe, and punctuate complete thoughts.', estimatedMinutes: 10 },
  { id: 'logic', order: 3, subject: 'Logic', title: 'Cause, rules & sequence', level: 'foundation', outcome: 'Follow conditions, consequences, and ordered steps.', estimatedMinutes: 10 },
];

export const getNextConcept = (completed: ConceptId[]) => LEARNING_PATH.find((concept) => !completed.includes(concept.id))?.id ?? null;
