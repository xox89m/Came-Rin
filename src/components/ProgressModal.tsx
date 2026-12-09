import React from 'react';
import { RotateCcw, X } from 'lucide-react';
import { LESSON_CARDS } from '../data/questions';
import { NumericChapter, PersistentStats } from '../types';
import { soundFX } from '../utils/audio';

interface ProgressModalProps {
  stats: PersistentStats;
  onResetStats: () => void;
  onClose: () => void;
}

export const ProgressModal: React.FC<ProgressModalProps> = ({
  stats,
  onResetStats,
  onClose,
}) => {
  const chapterCards = LESSON_CARDS.filter(
    (c): c is typeof c & { chapterNumber: NumericChapter } => c.chapterNumber !== undefined
  );

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <span className="pill-badge">✦ LEARNING PROGRESS</span>
            <h2 className="modal-title">สถิติความเก่งสะสม</h2>
          </div>
          <button
            type="button"
            className="icon-close-btn"
            aria-label="Close"
            onClick={() => {
              soundFX.playClick();
              onClose();
            }}
          >
            <X size={20} />
          </button>
        </div>

        <div className="progress-kpi-grid">
          <div className="progress-kpi-box">
            <div className="progress-kpi-val">{stats.highScore.toLocaleString()}</div>
            <div className="progress-kpi-lbl">สถิติสูงสุด</div>
          </div>
          <div className="progress-kpi-box">
            <div className="progress-kpi-val text-orange">{stats.totalCorrect}</div>
            <div className="progress-kpi-lbl">ตอบถูกสะสม</div>
          </div>
          <div className="progress-kpi-box">
            <div className="progress-kpi-val text-gold">★ {stats.totalStars}</div>
            <div className="progress-kpi-lbl">ดาวที่เก็บได้</div>
          </div>
        </div>

        <div className="chapter-progress-list">
          {chapterCards.map((ch) => {
            const cStat = stats.chapters[ch.chapterNumber];
            const pct =
              cStat.attempted > 0 ? Math.round((cStat.correct / cStat.attempted) * 100) : 0;
            return (
              <div key={ch.id} className="chapter-progress-row">
                <div className="chapter-progress-top">
                  <div>
                    <span className="chapter-progress-badge">{ch.badge}</span>
                    <span className="chapter-progress-name">{ch.title}</span>
                  </div>
                  <span className="chapter-progress-numbers">
                    {cStat.correct}/{cStat.attempted} ({pct}%)
                  </span>
                </div>
                <div className="progress-track">
                  <div className="progress-fill" style={{ width: `${pct}%` }} />
                </div>
              </div>
            );
          })}
        </div>

        <div className="modal-footer split-actions">
          <button
            type="button"
            className="btn-danger-outline"
            onClick={() => {
              soundFX.playClick();
              onResetStats();
            }}
          >
            <RotateCcw size={16} />
            <span>ล้างสถิติทั้งหมด</span>
          </button>
          <button
            type="button"
            className="btn-secondary-pill"
            onClick={() => {
              soundFX.playClick();
              onClose();
            }}
          >
            ปิดหน้าต่าง
          </button>
        </div>
      </div>
    </div>
  );
};
