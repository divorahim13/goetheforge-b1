// ============================================================================
// GoetheForge B1 — Core Type Definitions
// ============================================================================

/** German noun article (grammatical gender) */
export type Article = 'der' | 'die' | 'das';

// ── Theme Types ─────────────────────────────────────────────────────────────

export type ThemeCategory =
  | 'ernaehrung'
  | 'technologie'
  | 'umwelt'
  | 'bildung'
  | 'familie'
  | 'sport'
  | 'kleidung'
  | 'gesellschaft'
  | 'gesundheit'
  | 'reisen'
  | 'arbeit';

export interface ThemeArgument {
  type: 'pro' | 'contra';
  de: string;
  id: string;
  subCategory?: string;
}

export interface SubCategoryArgument {
  name: string;
  arguments: ThemeArgument[];
}

export interface Theme {
  id: number;
  titleDe: string;
  titleId: string;
  category: ThemeCategory;
  arguments: ThemeArgument[];
  hasSubCategories?: boolean;
  subCategories?: SubCategoryArgument[];
}

// ── Redemittel Types ────────────────────────────────────────────────────────

export type RedemittelSection =
  | 'schreiben-teil1'
  | 'schreiben-teil2'
  | 'schreiben-teil3'
  | 'sprechen-teil1'
  | 'sprechen-teil2'
  | 'sprechen-teil3';

export interface Redemittel {
  id: string;
  section: RedemittelSection;
  subSection: string;
  de: string;
  id_translation: string;
  context?: string;
}

// ── Vocabulary Types ────────────────────────────────────────────────────────

export type VocabCategory =
  | 'ernaehrung-gesundheit'
  | 'technologie-medien'
  | 'umwelt-gesellschaft'
  | 'bildung-beruf'
  | 'familie-soziales'
  | 'sport-freizeit'
  | 'kleidung-mode';

export interface VocabEntry {
  de: string;
  id: string;
  article?: Article;
  category: VocabCategory;
}

// ── Connector Types ─────────────────────────────────────────────────────────

export interface Connector {
  de: string;
  id: string;
  type: 'kausal' | 'kontrast' | 'zusatz' | 'schluss';
  verbPosition?: string;
}

// ── Scenario & Topic Types ──────────────────────────────────────────────────

export interface PlanningScenario {
  id: number;
  scenario: string;
  planningPoints: string;
  isExtra?: boolean;
}

export interface PresentationTopic {
  id: number;
  topic: string;
  guidingQuestion: string;
}

export interface LetterTopic {
  id: number;
  topic: string;
  mainContent: string;
}

export interface FormalTopic {
  id: number;
  topic: string;
  content: string;
}

// ── Presentation Template Types ─────────────────────────────────────────────

export interface PresentationTemplate {
  folie: number;
  title: string;
  content: string;
}

// ── Study Progress & Review Types ───────────────────────────────────────────

export interface ReviewItem {
  id: string;
  type: 'theme' | 'redemittel' | 'vocab' | 'presentation';
  itemId: string;
  easeFactor: number;
  interval: number;
  repetitions: number;
  nextReview: string; // ISO date string
  lastReview?: string; // ISO date string
}

export interface PresentationDraft {
  themeId: number;
  folien: { [key: number]: string };
  completedAt?: string; // ISO date string
  audioBlob?: string; // base64-encoded audio
}

export interface StudyProgress {
  themesLearned: string[];
  redemittelMastered: string[];
  vocabMastered: string[];
  presentationsCompleted: string[];
  streak: number;
  lastStudyDate: string; // ISO date string
  totalReviews: number;
}
