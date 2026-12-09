export type ChapterFilterId = 'all' | 'ch1' | 'ch2' | 'ch3' | 'ch4' | 'ch5';
export type NumericChapter = 1 | 2 | 3 | 4 | 5;
export type DifficultyId = 'easy' | 'medium' | 'hard';
export type TimeModeId = 'day' | 'cycle' | 'night';
export type GamePhase =
  | 'menu'
  | 'wardrobe'
  | 'countdown'
  | 'playing'
  | 'paused'
  | 'gameover'
  | 'victory';
export type LaneIndex = 0 | 1 | 2;

export type HeadwearId =
  | 'cat'
  | 'bunny'
  | 'cap'
  | 'crown'
  | 'halo'
  | 'wizard'
  | 'headphones';

export type OutfitId =
  | 'orange_hoodie'
  | 'sky_uniform'
  | 'sakura_dress'
  | 'ninja_shadow'
  | 'galaxy_suit'
  | 'golden_champion';

export type HairColorId =
  | 'choco'
  | 'blonde'
  | 'sakura_pink'
  | 'cyber_blue'
  | 'crimson'
  | 'silver_white'
  | 'violet_magic';

export type EffectId =
  | 'none'
  | 'rainbow_stars'
  | 'fire_wings'
  | 'ice_crystal'
  | 'orbit_orbs';

// Backwards-compatible alias
export type AccessoryId = HeadwearId;

export type CosmeticCategory = 'headwear' | 'outfit' | 'hairColor' | 'effect';

export interface CharacterLoadout {
  headwear: HeadwearId;
  outfit: OutfitId;
  hairColor: HairColorId;
  effect: EffectId;
}

export interface CosmeticItemMeta {
  id: string;
  category: CosmeticCategory;
  title: string;
  subtitle: string;
  price: number; // 0 = unlocked by default
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  effectTag?: string;
  auraHex?: number;
  previewColor: string;
  secondaryColor?: string;
}

export interface MathQuestion {
  id: number;
  chapter: NumericChapter;
  chapterTitle: string;
  prompt: string;
  correctAnswer: string;
  distractors: [string, string];
}

export interface ActiveQuestionState {
  question: MathQuestion;
  indexInRun: number;
  totalInRun: number;
  laneChoices: [string, string, string];
  correctLane: LaneIndex;
  elapsedSec: number;
  durationSec: number;
}

export interface LessonCardMeta {
  id: ChapterFilterId;
  chapterNumber?: NumericChapter;
  badge: string;
  title: string;
  subtitle: string;
  rangeLabel: string;
}

export interface DifficultyConfig {
  id: DifficultyId;
  title: string;
  subtitle: string;
  maxHearts: number;
  baseSpeed: number;
  questionDurationSec: number;
}

export interface AccessoryConfig {
  id: HeadwearId;
  title: string;
  subtitle: string;
}

export interface ChapterStat {
  correct: number;
  attempted: number;
}

export interface PersistentStats {
  highScore: number;
  totalCorrect: number;
  totalAttempted: number;
  totalStars: number;
  coins: number;
  ownedItems: string[];
  equipped: CharacterLoadout;
  timeMode: TimeModeId;
  chapters: Record<NumericChapter, ChapterStat>;
}

export interface LiveHudSnapshot {
  score: number;
  hearts: number;
  maxHearts: number;
  multiplier: number;
  maxCombo: number;
  starsInRun: number;
  coinsEarnedInRun: number;
  correctInRun: number;
  attemptedInRun: number;
  currentLane: LaneIndex;
  chaserDistance: number; // 0 (caught) to 100 (far away)
  slowMoEnergy: number; // 0 to 100
  slowMoActive: boolean;
  isDashing: boolean;
  isTurbo: boolean;
  isNightNow: boolean;
  cycleSecondsLeft: number;
  activeQuestion: ActiveQuestionState | null;
}

export interface ToastMessage {
  id: number;
  text: string;
  tone: 'success' | 'warning' | 'info';
}
