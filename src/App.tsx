import React, { useCallback, useEffect, useRef, useState } from 'react';
import { RunnerScene } from './engine/RunnerScene';
import {
  ChapterFilterId,
  CharacterLoadout,
  CosmeticCategory,
  CosmeticItemMeta,
  DifficultyId,
  EffectId,
  GamePhase,
  HairColorId,
  HeadwearId,
  LaneIndex,
  LiveHudSnapshot,
  NumericChapter,
  OutfitId,
  PersistentStats,
  TimeModeId,
  ToastMessage,
} from './types';
import {
  clearLearningStatsKeepWardrobe,
  loadStats,
  saveStats,
} from './utils/storage';
import { soundFX } from './utils/audio';
import { MenuOverlay } from './components/MenuOverlay';
import { WardrobeShopOverlay } from './components/WardrobeShopOverlay';
import { CheatSheetModal } from './components/CheatSheetModal';
import { ProgressModal } from './components/ProgressModal';
import { GameplayHud } from './components/GameplayHud';
import {
  CountdownOverlay,
  FeedbackToast,
  PauseOverlay,
  RunSummaryData,
  SummaryOverlay,
} from './components/Overlays';

const INITIAL_HUD: LiveHudSnapshot = {
  score: 0,
  hearts: 7,
  maxHearts: 7,
  multiplier: 1,
  maxCombo: 1,
  starsInRun: 0,
  coinsEarnedInRun: 0,
  correctInRun: 0,
  attemptedInRun: 0,
  currentLane: 1,
  chaserDistance: 100,
  slowMoEnergy: 100,
  slowMoActive: false,
  isDashing: false,
  isTurbo: false,
  isNightNow: false,
  cycleSecondsLeft: 60,
  activeQuestion: null,
};

export const App: React.FC = () => {
  const canvasContainerRef = useRef<HTMLDivElement | null>(null);
  const runnerRef = useRef<RunnerScene | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const [selectedChapter, setSelectedChapter] = useState<ChapterFilterId>('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<DifficultyId>('medium');
  const [showTouchControls, setShowTouchControls] = useState<boolean>(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);

  const [phase, setPhase] = useState<GamePhase>('menu');
  const [countdownVal, setCountdownVal] = useState<number>(3);
  const [hud, setHud] = useState<LiveHudSnapshot>(INITIAL_HUD);
  const [stats, setStats] = useState<PersistentStats>(() => loadStats());
  const [previewLoadout, setPreviewLoadout] = useState<CharacterLoadout>(
    () => loadStats().equipped
  );

  const [showCheatSheet, setShowCheatSheet] = useState<boolean>(false);
  const [showProgressModal, setShowProgressModal] = useState<boolean>(false);
  const [runSummary, setRunSummary] = useState<RunSummaryData | null>(null);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const triggerToast = useCallback(
    (text: string, tone: 'success' | 'warning' | 'info' = 'info') => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
      setToast({ id: Date.now() + Math.random(), text, tone });
      toastTimerRef.current = window.setTimeout(() => {
        setToast(null);
      }, 2500);
    },
    []
  );

  // Initialize Three.js RunnerScene
  useEffect(() => {
    if (!canvasContainerRef.current) return;

    const initial = loadStats();
    const engine = new RunnerScene(canvasContainerRef.current, {
      onHudUpdate: (snapshot) => setHud(snapshot),
      onPhaseChange: (nextPhase) => setPhase(nextPhase),
      onToast: (text, tone) => triggerToast(text, tone),
      onCoinsEarned: (amount: number) => {
        setStats((prev) => {
          const updated: PersistentStats = {
            ...prev,
            coins: prev.coins + amount,
          };
          saveStats(updated);
          return updated;
        });
      },
      onQuestionAnswered: (chapter: NumericChapter, isCorrect: boolean) => {
        setStats((prev) => {
          const prevCh = prev.chapters[chapter] ?? { correct: 0, attempted: 0 };
          const updated: PersistentStats = {
            ...prev,
            totalCorrect: prev.totalCorrect + (isCorrect ? 1 : 0),
            totalAttempted: prev.totalAttempted + 1,
            chapters: {
              ...prev.chapters,
              [chapter]: {
                correct: prevCh.correct + (isCorrect ? 1 : 0),
                attempted: prevCh.attempted + 1,
              },
            },
          };
          saveStats(updated);
          return updated;
        });
      },
      onRunFinished: (summary) => {
        setStats((prev) => {
          const isNewHigh = summary.score > prev.highScore;
          const updated: PersistentStats = {
            ...prev,
            highScore: Math.max(prev.highScore, summary.score),
            totalStars: prev.totalStars + summary.stars,
          };
          saveStats(updated);
          setRunSummary({
            ...summary,
            isNewHighScore: isNewHigh && summary.score > 0,
          });
          return updated;
        });
      },
    });

    engine.setLoadout(initial.equipped);
    engine.setTimeMode(initial.timeMode);
    runnerRef.current = engine;

    return () => {
      engine.destroy();
      runnerRef.current = null;
    };
  }, [triggerToast]);

  // 3-2-1 Countdown effect
  useEffect(() => {
    if (phase !== 'countdown') return;
    setCountdownVal(3);
    soundFX.playCountdown(false);

    const t1 = window.setTimeout(() => {
      setCountdownVal(2);
      soundFX.playCountdown(false);
    }, 750);

    const t2 = window.setTimeout(() => {
      setCountdownVal(1);
      soundFX.playCountdown(false);
    }, 1500);

    const t3 = window.setTimeout(() => {
      soundFX.playCountdown(true);
      runnerRef.current?.beginPlayingAfterCountdown();
    }, 2250);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [phase]);

  // Keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (showCheatSheet || showProgressModal) {
        if (e.key === 'Escape') {
          setShowCheatSheet(false);
          setShowProgressModal(false);
        }
        return;
      }

      const engine = runnerRef.current;
      if (!engine) return;

      if (phase === 'wardrobe') {
        if (e.key === 'Escape') {
          e.preventDefault();
          setPreviewLoadout(stats.equipped);
          engine.exitWardrobe(stats.equipped);
        }
        return;
      }

      if (phase === 'playing') {
        switch (e.code) {
          case 'KeyA':
          case 'ArrowLeft':
            e.preventDefault();
            engine.moveLane(-1);
            break;
          case 'KeyD':
          case 'ArrowRight':
            e.preventDefault();
            engine.moveLane(1);
            break;
          case 'KeyW':
          case 'ArrowUp':
            e.preventDefault();
            engine.jump();
            break;
          case 'KeyS':
          case 'ArrowDown':
          case 'ShiftLeft':
          case 'ShiftRight':
            e.preventDefault();
            engine.slide();
            break;
          case 'Digit1':
          case 'Numpad1':
            e.preventDefault();
            engine.answerChoiceByClick(0);
            break;
          case 'Digit2':
          case 'Numpad2':
            e.preventDefault();
            engine.answerChoiceByClick(1);
            break;
          case 'Digit3':
          case 'Numpad3':
            e.preventDefault();
            engine.answerChoiceByClick(2);
            break;
          case 'Space':
          case 'Enter':
            e.preventDefault();
            engine.triggerFastDash();
            break;
          case 'KeyF':
            e.preventDefault();
            engine.toggleSlowMo();
            break;
          case 'KeyP':
          case 'Escape':
            e.preventDefault();
            engine.pauseGame();
            break;
          default:
            break;
        }
      } else if (phase === 'paused') {
        if (e.code === 'KeyP' || e.code === 'Escape') {
          e.preventDefault();
          engine.resumeGame();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [phase, showCheatSheet, showProgressModal, stats.equipped]);

  // Touch swipe support during gameplay
  useEffect(() => {
    let startX = 0;
    let startY = 0;

    const onTouchStart = (e: TouchEvent) => {
      if (phase !== 'playing' || e.touches.length === 0) return;
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
    };

    const onTouchEnd = (e: TouchEvent) => {
      if (phase !== 'playing' || e.changedTouches.length === 0) return;
      const dx = e.changedTouches[0].clientX - startX;
      const dy = e.changedTouches[0].clientY - startY;
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 32) return;

      if (Math.abs(dx) > Math.abs(dy)) {
        runnerRef.current?.moveLane(dx > 0 ? 1 : -1);
      } else if (dy < 0) {
        runnerRef.current?.jump();
      } else {
        runnerRef.current?.slide();
      }
    };

    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    return () => {
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchend', onTouchEnd);
    };
  }, [phase]);

  const handleSelectDifficulty = (diff: DifficultyId) => {
    setSelectedDifficulty(diff);
    runnerRef.current?.setDifficulty(diff);
  };

  const handleSelectChapter = (ch: ChapterFilterId) => {
    setSelectedChapter(ch);
    runnerRef.current?.setChapterFilter(ch);
  };

  const handleSelectTimeMode = (mode: TimeModeId) => {
    setStats((prev) => {
      const updated: PersistentStats = {
        ...prev,
        timeMode: mode,
      };
      saveStats(updated);
      return updated;
    });
    runnerRef.current?.setTimeMode(mode);
  };

  const handleCycleTimeMode = () => {
    const order: TimeModeId[] = ['day', 'cycle', 'night'];
    const next = order[(order.indexOf(stats.timeMode) + 1) % order.length];
    handleSelectTimeMode(next);
    const labels: Record<TimeModeId, string> = {
      day: '☀️ โหมดกลางวันตลอด (ไม่มีกลางคืน)',
      cycle: '🌗 โหมดสลับกลางวัน-กลางคืนทุก 1 นาที',
      night: '🌙 โหมดกลางคืนตลอด',
    };
    triggerToast(labels[next], 'info');
  };

  const handleStartGame = () => {
    setRunSummary(null);
    runnerRef.current?.startNewRun(selectedChapter, selectedDifficulty, stats.equipped);
  };

  const handleOpenWardrobe = () => {
    setRunSummary(null);
    setPreviewLoadout(stats.equipped);
    runnerRef.current?.enterWardrobe(stats.equipped);
  };

  const handleCloseWardrobe = () => {
    setPreviewLoadout(stats.equipped);
    runnerRef.current?.exitWardrobe(stats.equipped);
  };

  const handlePreviewChange = (next: CharacterLoadout) => {
    setPreviewLoadout(next);
    runnerRef.current?.setLoadout(next);
  };

  const handleEquipOwned = (category: CosmeticCategory, itemId: string) => {
    setStats((prev) => {
      if (!prev.ownedItems.includes(itemId)) return prev;
      const nextEquipped: CharacterLoadout = { ...prev.equipped };
      if (category === 'headwear') nextEquipped.headwear = itemId as HeadwearId;
      if (category === 'outfit') nextEquipped.outfit = itemId as OutfitId;
      if (category === 'hairColor') nextEquipped.hairColor = itemId as HairColorId;
      if (category === 'effect') nextEquipped.effect = itemId as EffectId;

      const updated: PersistentStats = {
        ...prev,
        equipped: nextEquipped,
      };
      saveStats(updated);
      runnerRef.current?.setLoadout(nextEquipped);
      return updated;
    });
  };

  const handleBuyItem = (item: CosmeticItemMeta) => {
    if (stats.ownedItems.includes(item.id)) {
      handleEquipOwned(item.category, item.id);
      return;
    }

    if (stats.coins < item.price) {
      soundFX.playWrong();
      triggerToast(
        `เหรียญยังไม่พอ! ขาดอีก ${item.price - stats.coins} 🪙 ไปวิ่งเก็บเหรียญกัน!`,
        'warning'
      );
      return;
    }

    setStats((prev) => {
      const nextEquipped: CharacterLoadout = { ...prev.equipped };
      if (item.category === 'headwear') nextEquipped.headwear = item.id as HeadwearId;
      if (item.category === 'outfit') nextEquipped.outfit = item.id as OutfitId;
      if (item.category === 'hairColor') nextEquipped.hairColor = item.id as HairColorId;
      if (item.category === 'effect') nextEquipped.effect = item.id as EffectId;

      const updated: PersistentStats = {
        ...prev,
        coins: prev.coins - item.price,
        ownedItems: Array.from(new Set([...prev.ownedItems, item.id])),
        equipped: nextEquipped,
      };
      saveStats(updated);
      setPreviewLoadout(nextEquipped);
      runnerRef.current?.setLoadout(nextEquipped);
      return updated;
    });

    soundFX.playPurchase();
    runnerRef.current?.spinWardrobePreview(true);
    triggerToast(`ซื้อและสวมใส่ "${item.title}" เรียบร้อยแล้ว! ✨`, 'success');
  };

  const handleResetStats = () => {
    setStats((prev) => clearLearningStatsKeepWardrobe(prev));
    triggerToast('ล้างสถิติการเรียนเรียบร้อยแล้ว (เหรียญและชุดแต่งตัวยังอยู่ครบ!)', 'info');
  };

  const handleToggleSound = () => {
    const next = !soundEnabled;
    soundFX.enabled = next;
    setSoundEnabled(next);
    if (next) soundFX.playClick();
  };

  return (
    <div className="app-shell">
      <div id="canvas-container" ref={canvasContainerRef} />

      {phase === 'playing' && hud.slowMoActive && <div className="slowmo-vignette" />}

      {phase === 'menu' && (
        <MenuOverlay
          selectedChapter={selectedChapter}
          selectedDifficulty={selectedDifficulty}
          showTouchControls={showTouchControls}
          isNightNow={hud.isNightNow}
          stats={stats}
          onSelectChapter={handleSelectChapter}
          onSelectDifficulty={handleSelectDifficulty}
          onSelectTimeMode={handleSelectTimeMode}
          onToggleTouchControls={setShowTouchControls}
          onStartGame={handleStartGame}
          onOpenWardrobe={handleOpenWardrobe}
          onOpenCheatSheet={() => setShowCheatSheet(true)}
          onOpenProgress={() => setShowProgressModal(true)}
        />
      )}

      {phase === 'wardrobe' && (
        <WardrobeShopOverlay
          coins={stats.coins}
          ownedItems={stats.ownedItems}
          equipped={stats.equipped}
          previewLoadout={previewLoadout}
          isNightNow={hud.isNightNow}
          timeMode={stats.timeMode}
          onCycleTimeMode={handleCycleTimeMode}
          onPreviewChange={handlePreviewChange}
          onEquipOwned={handleEquipOwned}
          onBuyItem={handleBuyItem}
          onSpinCharacter={() => runnerRef.current?.spinWardrobePreview(false)}
          onClose={handleCloseWardrobe}
        />
      )}

      {phase === 'countdown' && <CountdownOverlay value={countdownVal} />}

      {(phase === 'playing' || phase === 'paused') && (
        <GameplayHud
          hud={hud}
          timeMode={stats.timeMode}
          soundEnabled={soundEnabled}
          showTouchControls={showTouchControls}
          onCycleTimeMode={handleCycleTimeMode}
          onToggleSound={handleToggleSound}
          onPause={() => runnerRef.current?.pauseGame()}
          onAnswerChoice={(lane: LaneIndex) => runnerRef.current?.answerChoiceByClick(lane)}
          onMoveLane={(delta) => runnerRef.current?.moveLane(delta)}
          onJump={() => runnerRef.current?.jump()}
          onSlide={() => runnerRef.current?.slide()}
          onFastDash={() => runnerRef.current?.triggerFastDash()}
          onToggleSlowMo={() => runnerRef.current?.toggleSlowMo()}
        />
      )}

      {phase === 'paused' && (
        <PauseOverlay
          onResume={() => runnerRef.current?.resumeGame()}
          onRestart={handleStartGame}
          onHome={() => runnerRef.current?.returnToMenu()}
        />
      )}

      {(phase === 'gameover' || phase === 'victory') && runSummary && (
        <SummaryOverlay
          summary={runSummary}
          onRestart={handleStartGame}
          onOpenWardrobe={handleOpenWardrobe}
          onHome={() => runnerRef.current?.returnToMenu()}
        />
      )}

      {showCheatSheet && <CheatSheetModal onClose={() => setShowCheatSheet(false)} />}

      {showProgressModal && (
        <ProgressModal
          stats={stats}
          onResetStats={handleResetStats}
          onClose={() => setShowProgressModal(false)}
        />
      )}

      <FeedbackToast toast={toast} />
    </div>
  );
};

export default App;
