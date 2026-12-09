import { DEFAULT_LOADOUT, DEFAULT_OWNED_ITEMS } from '../data/cosmetics';
import { PersistentStats } from '../types';

const STORAGE_KEY = 'prime_runner_cute_math_stats_v1';
const STARTER_COINS = 400;

export function createInitialStats(): PersistentStats {
  return {
    highScore: 0,
    totalCorrect: 0,
    totalAttempted: 0,
    totalStars: 0,
    coins: STARTER_COINS,
    ownedItems: [...DEFAULT_OWNED_ITEMS],
    equipped: { ...DEFAULT_LOADOUT },
    timeMode: 'cycle',
    chapters: {
      1: { correct: 0, attempted: 0 },
      2: { correct: 0, attempted: 0 },
      3: { correct: 0, attempted: 0 },
      4: { correct: 0, attempted: 0 },
      5: { correct: 0, attempted: 0 },
    },
  };
}

export function loadStats(): PersistentStats {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialStats();
    const parsed = JSON.parse(raw) as Partial<PersistentStats>;
    const base = createInitialStats();

    const totalCorrect = typeof parsed.totalCorrect === 'number' ? parsed.totalCorrect : 0;
    const totalStars = typeof parsed.totalStars === 'number' ? parsed.totalStars : 0;
    const migratedCoins =
      typeof parsed.coins === 'number'
        ? parsed.coins
        : STARTER_COINS + totalCorrect * 15 + totalStars * 5;

    const ownedSet = new Set<string>([
      ...DEFAULT_OWNED_ITEMS,
      ...(Array.isArray(parsed.ownedItems) ? parsed.ownedItems : []),
    ]);

    return {
      highScore: typeof parsed.highScore === 'number' ? parsed.highScore : 0,
      totalCorrect,
      totalAttempted: typeof parsed.totalAttempted === 'number' ? parsed.totalAttempted : 0,
      totalStars,
      coins: migratedCoins,
      ownedItems: Array.from(ownedSet),
      equipped: {
        headwear: parsed.equipped?.headwear ?? DEFAULT_LOADOUT.headwear,
        outfit: parsed.equipped?.outfit ?? DEFAULT_LOADOUT.outfit,
        hairColor: parsed.equipped?.hairColor ?? DEFAULT_LOADOUT.hairColor,
        effect: parsed.equipped?.effect ?? DEFAULT_LOADOUT.effect,
      },
      timeMode:
        parsed.timeMode === 'day' || parsed.timeMode === 'night' || parsed.timeMode === 'cycle'
          ? parsed.timeMode
          : 'cycle',
      chapters: {
        1: parsed.chapters?.[1] ?? base.chapters[1],
        2: parsed.chapters?.[2] ?? base.chapters[2],
        3: parsed.chapters?.[3] ?? base.chapters[3],
        4: parsed.chapters?.[4] ?? base.chapters[4],
        5: parsed.chapters?.[5] ?? base.chapters[5],
      },
    };
  } catch {
    return createInitialStats();
  }
}

export function saveStats(stats: PersistentStats): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stats));
  } catch {
    // Ignore storage quota errors
  }
}

export function clearLearningStatsKeepWardrobe(current: PersistentStats): PersistentStats {
  const base = createInitialStats();
  const next: PersistentStats = {
    ...base,
    coins: current.coins,
    ownedItems: current.ownedItems,
    equipped: current.equipped,
    timeMode: current.timeMode,
  };
  saveStats(next);
  return next;
}
