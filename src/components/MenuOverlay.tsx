import React from 'react';
import { ArrowRight, Moon, Sparkles, Sun, Sunset } from 'lucide-react';
import { DIFFICULTIES, LESSON_CARDS } from '../data/questions';
import { getCosmeticById } from '../data/cosmetics';
import { ChapterFilterId, DifficultyId, PersistentStats, TimeModeId } from '../types';
import { soundFX } from '../utils/audio';

interface MenuOverlayProps {
  selectedChapter: ChapterFilterId;
  selectedDifficulty: DifficultyId;
  showTouchControls: boolean;
  isNightNow: boolean;
  stats: PersistentStats;
  onSelectChapter: (id: ChapterFilterId) => void;
  onSelectDifficulty: (id: DifficultyId) => void;
  onSelectTimeMode: (mode: TimeModeId) => void;
  onToggleTouchControls: (checked: boolean) => void;
  onStartGame: () => void;
  onOpenWardrobe: () => void;
  onOpenCheatSheet: () => void;
  onOpenProgress: () => void;
}

const TIME_MODES: {
  id: TimeModeId;
  title: string;
  sub: string;
  icon: 'day' | 'cycle' | 'night';
}[] = [
  { id: 'day', title: 'กลางวันตลอด', sub: 'ไม่มีกลางคืน', icon: 'day' },
  { id: 'cycle', title: 'สลับทุก 1 นาที', sub: 'กลางวัน ↔ กลางคืน', icon: 'cycle' },
  { id: 'night', title: 'โหมดกลางคืน', sub: 'ไฟเมือง & ดวงดาว', icon: 'night' },
];

export const MenuOverlay: React.FC<MenuOverlayProps> = ({
  selectedChapter,
  selectedDifficulty,
  showTouchControls,
  isNightNow,
  stats,
  onSelectChapter,
  onSelectDifficulty,
  onSelectTimeMode,
  onToggleTouchControls,
  onStartGame,
  onOpenWardrobe,
  onOpenCheatSheet,
  onOpenProgress,
}) => {
  const accuracyPct =
    stats.totalAttempted > 0
      ? Math.round((stats.totalCorrect / stats.totalAttempted) * 100)
      : 0;

  const equippedOutfit = getCosmeticById(stats.equipped.outfit)?.title ?? 'ฮู้ดดี้ส้มต้นฉบับ';
  const equippedHair = getCosmeticById(stats.equipped.hairColor)?.title ?? 'น้ำตาลช็อกโกแลต';
  const equippedHat = getCosmeticById(stats.equipped.headwear)?.title ?? 'หูแมวเหมียวแสด';
  const equippedEffect =
    stats.equipped.effect !== 'none'
      ? getCosmeticById(stats.equipped.effect)?.title
      : undefined;

  return (
    <div
      className={`overlay-backdrop ${isNightNow ? 'night-backdrop' : ''}`}
      id="menu-overlay"
    >
      <div className="menu-card">
        {/* Top Header & KPI Cards */}
        <div className="menu-header">
          <div className="menu-brand">
            <span className="pill-badge">✦ 3D CUTE MATH RUNNER</span>
            <h1 className="menu-title">
              Titan <span className="text-orange">Came</span>
            </h1>
            <p className="menu-subtitle">
              วิ่งเล่นเก็บดาว หนีน้องหมาสารวัตรตัวกลม และพุ่งเข้าประตูคำตอบ
              <br />
              คณิตศาสตร์ครบ 60 ข้อ เรียงจากง่ายที่สุดไปยาก!
            </p>
          </div>

          <div className="menu-kpis">
            <div
              className="kpi-mini-card kpi-coin-card"
              onClick={onOpenWardrobe}
              title="เปิดร้านค้าแต่งตัว"
            >
              <div className="kpi-mini-value text-gold">🪙 {stats.coins.toLocaleString()}</div>
              <div className="kpi-mini-label">เหรียญสะสม</div>
            </div>
            <div className="kpi-mini-card">
              <div className="kpi-mini-value">{stats.highScore.toLocaleString()}</div>
              <div className="kpi-mini-label">สถิติสูงสุด</div>
            </div>
            <div className="kpi-mini-card">
              <div className="kpi-mini-value text-orange">{accuracyPct}%</div>
              <div className="kpi-mini-label">ความแม่นยำ</div>
            </div>
          </div>
        </div>

        {/* Section 1: Math Chapters */}
        <div className="menu-section">
          <div className="section-header-row">
            <span className="section-label">เลือกบทเรียนคณิตศาสตร์ (เรียงจากง่าย → ยาก)</span>
            <span className="section-pill">ครบ 60 ข้อ • 5 บทเรียน</span>
          </div>

          <div className="lessons-grid">
            {LESSON_CARDS.map((card) => {
              const active = selectedChapter === card.id;
              return (
                <button
                  key={card.id}
                  type="button"
                  className={`lesson-card ${active ? 'active' : ''}`}
                  onClick={() => {
                    soundFX.playClick();
                    onSelectChapter(card.id);
                  }}
                >
                  <div className="lesson-badge">{card.badge}</div>
                  <div className="lesson-title">{card.title}</div>
                  <div className="lesson-subtitle">{card.subtitle}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Section 2: Difficulty & Time-of-Day (Day / 1-Min Cycle / Night) */}
        <div className="menu-split-row">
          <div className="menu-half">
            <div className="section-header-row">
              <span className="section-label">ระดับความยาก & หัวใจ</span>
              <span className="section-pill">10 / 7 / 4 ดวง</span>
            </div>
            <div className="option-pill-grid">
              {DIFFICULTIES.map((diff) => {
                const active = selectedDifficulty === diff.id;
                return (
                  <button
                    key={diff.id}
                    type="button"
                    className={`option-card diff-option ${active ? 'active-dark' : ''}`}
                    onClick={() => {
                      soundFX.playClick();
                      onSelectDifficulty(diff.id);
                    }}
                  >
                    <div className="option-title">{diff.title}</div>
                    <div className="option-sub">{diff.subtitle}</div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="menu-half">
            <div className="section-header-row">
              <span className="section-label">บรรยากาศ & โหมดกลางคืน</span>
              <span className="section-pill">
                {isNightNow ? '🌙 ตอนนี้กลางคืน' : '☀️ ตอนนี้กลางวัน'}
              </span>
            </div>
            <div className="option-pill-grid">
              {TIME_MODES.map((tm) => {
                const active = stats.timeMode === tm.id;
                return (
                  <button
                    key={tm.id}
                    type="button"
                    className={`option-card time-option ${
                      active ? (tm.id === 'night' ? 'active-night' : 'active-orange') : ''
                    }`}
                    onClick={() => {
                      soundFX.playClick();
                      onSelectTimeMode(tm.id);
                    }}
                  >
                    <div className="option-title time-option-title">
                      {tm.icon === 'day' && <Sun size={13} />}
                      {tm.icon === 'cycle' && <Sunset size={13} />}
                      {tm.icon === 'night' && <Moon size={13} />}
                      <span>{tm.title}</span>
                    </div>
                    <div className="option-sub">{tm.sub}</div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Section 2.5: Wardrobe & Fashion Shop Launcher Banner */}
        <div className="menu-wardrobe-strip">
          <button
            type="button"
            className="wardrobe-launcher-card"
            onClick={() => {
              soundFX.playClick();
              onOpenWardrobe();
            }}
          >
            <div className="wardrobe-launcher-info">
              <div className="wardrobe-launcher-title">
                <Sparkles size={15} className="text-orange" />
                <span>ห้องแต่งตัว & ร้านค้าแฟชั่น 3D (ทุกไอเทมที่ซื้อมีวงแหวนออร่าไม่บังจอ!)</span>
              </div>
              <div className="wardrobe-launcher-tags">
                สวมใส่อยู่: {equippedHat} • {equippedOutfit} • ผม{equippedHair}
                {equippedEffect ? ` • ${equippedEffect}` : ''}
              </div>
            </div>
            <span className="wardrobe-launcher-cta">👗 แต่งตัว & ร้านค้า ✦</span>
          </button>
        </div>

        {/* Section 3: Primary CTA Row */}
        <div className="menu-cta-row">
          <button
            type="button"
            className="btn-start-primary"
            onClick={() => {
              soundFX.playClick();
              onStartGame();
            }}
          >
            <span>เริ่มวิ่งกันเลย!</span>
            <ArrowRight size={19} strokeWidth={2.5} />
          </button>

          <button
            type="button"
            className="btn-wardrobe-pill"
            onClick={() => {
              soundFX.playClick();
              onOpenWardrobe();
            }}
          >
            👗 แต่งตัว
          </button>

          <button
            type="button"
            className="btn-secondary-pill"
            onClick={() => {
              soundFX.playClick();
              onOpenCheatSheet();
            }}
          >
            สรุปสูตรน่ารักๆ
          </button>

          <button
            type="button"
            className="btn-secondary-pill"
            onClick={() => {
              soundFX.playClick();
              onOpenProgress();
            }}
          >
            สถิติการเรียน
          </button>
        </div>

        {/* Section 4: Controls Legend & Touch Toggle */}
        <div className="menu-footer">
          <div className="controls-legend">
            <kbd>A</kbd>
            <kbd>D</kbd>
            <span className="legend-text">ขยับทีละช่อง</span>
            <span className="legend-dot">•</span>
            <span className="legend-text">คลิกคำตอบด้านบน /</span>
            <kbd>1</kbd>
            <kbd>2</kbd>
            <kbd>3</kbd>
            <span className="legend-text">ตอบทันที (ถูก=วิ่งไว! ⚡)</span>
            <span className="legend-dot">•</span>
            <kbd>W</kbd>
            <span className="legend-text">กระโดด</span>
            <span className="legend-dot">•</span>
            <kbd>S</kbd>
            <span className="legend-text">สไลด์</span>
            <span className="legend-dot">•</span>
            <kbd>F</kbd>
            <span className="legend-text">ชะลอเวลา</span>
          </div>

          <label className="touch-toggle-label">
            <input
              type="checkbox"
              checked={showTouchControls}
              onChange={(e) => {
                soundFX.playClick();
                onToggleTouchControls(e.target.checked);
              }}
            />
            <span>ปุ่มกดบนหน้าจอ</span>
          </label>
        </div>
      </div>
    </div>
  );
};
