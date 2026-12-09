import React from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Moon,
  Pause,
  Sun,
  Volume2,
  VolumeX,
  Zap,
} from 'lucide-react';
import { getSpeedBonusInfo } from '../data/questions';
import { LaneIndex, LiveHudSnapshot, TimeModeId } from '../types';

interface GameplayHudProps {
  hud: LiveHudSnapshot;
  timeMode: TimeModeId;
  soundEnabled: boolean;
  showTouchControls: boolean;
  onCycleTimeMode: () => void;
  onToggleSound: () => void;
  onPause: () => void;
  onAnswerChoice: (lane: LaneIndex) => void;
  onMoveLane: (delta: -1 | 1) => void;
  onJump: () => void;
  onSlide: () => void;
  onFastDash: () => void;
  onToggleSlowMo: () => void;
}

export const GameplayHud: React.FC<GameplayHudProps> = ({
  hud,
  timeMode,
  soundEnabled,
  showTouchControls,
  onCycleTimeMode,
  onToggleSound,
  onPause,
  onAnswerChoice,
  onMoveLane,
  onJump,
  onSlide,
  onFastDash,
  onToggleSlowMo,
}) => {
  const q = hud.activeQuestion;
  const bonusInfo = q ? getSpeedBonusInfo(q.elapsedSec) : { label: 'ทันเวลา 🧡 +100', bonus: 100 };
  const remainingSec = q ? Math.max(0, q.durationSec - q.elapsedSec) : 0;
  const remainingPct = q
    ? Math.max(0, Math.min(100, (remainingSec / q.durationSec) * 100))
    : 100;

  const chaserLabel =
    hud.chaserDistance >= 68
      ? 'ห่างไกล'
      : hud.chaserDistance >= 36
      ? 'กำลังตามมา'
      : 'ประชิดตัวแล้ว!';

  const chaserDangerPct = Math.max(8, 100 - hud.chaserDistance);
  const laneHints = ['ซ้าย • คลิกตอบ / 1', 'กลาง • คลิกตอบ / 2', 'ขวา • คลิกตอบ / 3'];

  return (
    <div className="hud-layer">
      <div className="hud-top-bar">
        {/* Top-Left Score & Hearts Card */}
        <div className="hud-card hud-score-card">
          <div className="hud-score-top">
            <span className="hud-eyebrow">TITAN SCORE</span>
            <span className="hud-hearts">
              ♥ {hud.hearts}/{hud.maxHearts}
            </span>
          </div>
          <div className="hud-hearts-icons" aria-hidden="true">
            {Array.from({ length: hud.maxHearts }).map((_, idx) => (
              <span
                key={idx}
                className={`heart-dot ${idx < hud.hearts ? 'alive' : 'lost'}`}
              >
                ♥
              </span>
            ))}
          </div>
          <div className="hud-score-main">
            <span className="hud-score-number">{hud.score.toLocaleString()}</span>
            <span className="hud-multiplier-pill">×{hud.multiplier}</span>
          </div>
          <div className="hud-stars-row">
            <span>★ {hud.starsInRun}</span>
            <span className="hud-coins-pill">🪙 +{hud.coinsEarnedInRun}</span>
            {hud.isTurbo && <span className="turbo-pill">⚡ วิ่งไว!</span>}
          </div>
        </div>

        {/* Top-Center Active Math Question Card */}
        {q && (
          <div className="hud-card hud-question-card">
            <div className="hud-q-meta">
              <span className="hud-q-count">
                ข้อ {q.indexInRun + 1} / {q.totalInRun}
              </span>
              <span className="hud-q-chapter">● {q.question.chapterTitle}</span>
              <span className="hud-q-bonus">{bonusInfo.label}</span>
            </div>

            <div className="hud-q-prompt">{q.question.prompt}</div>

            <div className="hud-lanes-row">
              {([0, 1, 2] as LaneIndex[]).map((laneIdx) => {
                const selected = hud.currentLane === laneIdx;
                return (
                  <button
                    key={laneIdx}
                    type="button"
                    className={`hud-lane-btn ${selected ? 'selected' : ''}`}
                    title="คลิกเพื่อตอบข้อนี้ทันที! (ตอบถูกวิ่งไว)"
                    onClick={() => onAnswerChoice(laneIdx)}
                  >
                    <span className="hud-lane-hint">{laneHints[laneIdx]}</span>
                    <span className="hud-lane-choice">{q.laneChoices[laneIdx]}</span>
                  </button>
                );
              })}
            </div>

            <div className="hud-q-bottom">
              <div className="hud-timer-track">
                <div
                  className="hud-timer-fill"
                  style={{ width: `${remainingPct}%` }}
                />
              </div>
              <span className="hud-timer-sec">{remainingSec.toFixed(1)}s</span>
              <button
                type="button"
                className={`hud-dash-btn ${hud.isTurbo ? 'dashing' : ''}`}
                onClick={onFastDash}
              >
                <Zap size={14} />
                <span>พุ่งตอบเลย! ⚡</span>
              </button>
            </div>
          </div>
        )}

        {/* Top-Right Controls, Inspector Puppy Meter & Slow-Mo */}
        <div className="hud-right-stack">
          <div className="hud-icon-actions">
            <button
              type="button"
              className={`hud-time-pill ${hud.isNightNow ? 'night' : 'day'}`}
              title="คลิกเพื่อสลับโหมดเวลา (กลางวัน / สลับทุก 1 นาที / กลางคืน)"
              onClick={onCycleTimeMode}
            >
              {hud.isNightNow ? <Moon size={14} /> : <Sun size={14} />}
              <span>
                {timeMode === 'cycle'
                  ? `${hud.isNightNow ? 'กลางคืน' : 'กลางวัน'} (${hud.cycleSecondsLeft}s)`
                  : timeMode === 'night'
                  ? 'กลางคืนตลอด'
                  : 'กลางวันตลอด'}
              </span>
            </button>
            <button
              type="button"
              className="hud-icon-btn"
              aria-label="Toggle Sound"
              title="เปิด/ปิดเสียง"
              onClick={onToggleSound}
            >
              {soundEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
            </button>
            <button
              type="button"
              className="hud-icon-btn"
              aria-label="Pause Game"
              title="พักเกม (P)"
              onClick={onPause}
            >
              <Pause size={18} />
            </button>
          </div>

          <div className="hud-card hud-status-mini">
            <div className="hud-mini-row">
              <span>🐶 น้องหมาสารวัตร</span>
              <strong className={hud.chaserDistance < 36 ? 'text-danger' : 'text-orange'}>
                {chaserLabel}
              </strong>
            </div>
            <div className="hud-mini-bar">
              <div
                className="hud-mini-fill chaser-fill"
                style={{ width: `${chaserDangerPct}%` }}
              />
            </div>

            <div className="hud-mini-row mt-2">
              <span>พลังชะลอเวลา {hud.slowMoEnergy}%</span>
            </div>
            <div className="hud-mini-bar">
              <div
                className="hud-mini-fill slowmo-fill"
                style={{ width: `${hud.slowMoEnergy}%` }}
              />
            </div>
            <button
              type="button"
              className={`hud-slowmo-btn ${hud.slowMoActive ? 'active' : ''}`}
              onClick={onToggleSlowMo}
            >
              Focus Slow-Mo <kbd>F</kbd>
            </button>
          </div>
        </div>
      </div>

      {/* Optional On-Screen Touch / Click Controls (Step 1 lane at a time!) */}
      {showTouchControls && (
        <div className="touch-controls-bar">
          <div className="touch-cluster">
            <button
              type="button"
              className="touch-btn"
              aria-label="Move Left 1 Lane"
              onClick={() => onMoveLane(-1)}
            >
              <ArrowLeft size={22} />
              <span>ซ้าย</span>
            </button>
            <button
              type="button"
              className="touch-btn"
              aria-label="Move Right 1 Lane"
              onClick={() => onMoveLane(1)}
            >
              <ArrowRight size={22} />
              <span>ขวา</span>
            </button>
          </div>

          <div className="touch-cluster">
            <button
              type="button"
              className="touch-btn"
              aria-label="Slide"
              onClick={onSlide}
            >
              <ArrowDown size={22} />
              <span>สไลด์</span>
            </button>
            <button
              type="button"
              className="touch-btn"
              aria-label="Jump"
              onClick={onJump}
            >
              <ArrowUp size={22} />
              <span>กระโดด</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
