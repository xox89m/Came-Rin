import React from 'react';
import { ToastMessage } from '../types';
import { soundFX } from '../utils/audio';

interface CountdownOverlayProps {
  value: number;
}

export const CountdownOverlay: React.FC<CountdownOverlayProps> = ({ value }) => (
  <div className="countdown-overlay">
    <div className="countdown-bubble">{value > 0 ? value : 'วิ่งเลย!'}</div>
  </div>
);

interface PauseOverlayProps {
  onResume: () => void;
  onRestart: () => void;
  onHome: () => void;
}

export const PauseOverlay: React.FC<PauseOverlayProps> = ({
  onResume,
  onRestart,
  onHome,
}) => (
  <div className="overlay-backdrop">
    <div className="dialog-card">
      <span className="pill-badge">✦ PAUSED</span>
      <h2 className="dialog-title">พักเหนื่อยแป๊บนึงนะ</h2>
      <p className="dialog-sub">พร้อมเมื่อไหร่กดกลับมาวิ่งคำนวณต่อได้เลย!</p>

      <div className="dialog-actions">
        <button
          type="button"
          className="btn-start-primary full-width"
          onClick={() => {
            soundFX.playClick();
            onResume();
          }}
        >
          วิ่งต่อเลย (P)
        </button>
        <button
          type="button"
          className="btn-secondary-pill full-width"
          onClick={() => {
            soundFX.playClick();
            onRestart();
          }}
        >
          เริ่มรอบใหม่
        </button>
        <button
          type="button"
          className="btn-secondary-pill full-width"
          onClick={() => {
            soundFX.playClick();
            onHome();
          }}
        >
          กลับหน้าหลัก
        </button>
      </div>
    </div>
  </div>
);

export interface RunSummaryData {
  victory: boolean;
  score: number;
  isNewHighScore: boolean;
  stars: number;
  coinsEarned: number;
  correct: number;
  attempted: number;
  maxCombo: number;
}

interface SummaryOverlayProps {
  summary: RunSummaryData;
  onRestart: () => void;
  onOpenWardrobe: () => void;
  onHome: () => void;
}

export const SummaryOverlay: React.FC<SummaryOverlayProps> = ({
  summary,
  onRestart,
  onOpenWardrobe,
  onHome,
}) => {
  const acc =
    summary.attempted > 0
      ? Math.round((summary.correct / summary.attempted) * 100)
      : 0;

  return (
    <div className="overlay-backdrop">
      <div className="dialog-card summary-card">
        <span className="pill-badge">
          {summary.victory ? '✦ COURSE COMPLETE!' : '🐶 น้องหมาสารวัตรวิ่งทันแล้ว!'}
        </span>
        <h2 className="dialog-title">
          {summary.victory ? 'เก่งสุดๆ พิชิตคอร์สสำเร็จ!' : 'จบรอบการวิ่งแล้ว สู้ใหม่นะ!'}
        </h2>
        {summary.isNewHighScore && (
          <div className="new-record-pill">🏆 ทำลายสถิติสูงสุดใหม่!</div>
        )}

        <div className="summary-stats-grid">
          <div className="summary-stat-box">
            <div className="summary-stat-val text-orange">
              {summary.score.toLocaleString()}
            </div>
            <div className="summary-stat-lbl">คะแนนรวม</div>
          </div>
          <div className="summary-stat-box">
            <div className="summary-stat-val">
              {summary.correct}/{summary.attempted} ({acc}%)
            </div>
            <div className="summary-stat-lbl">ตอบถูก & ความแม่นยำ</div>
          </div>
          <div className="summary-stat-box">
            <div className="summary-stat-val text-gold">
              🪙 +{summary.coinsEarned} (★ {summary.stars})
            </div>
            <div className="summary-stat-lbl">เหรียญ & ดาวที่ได้รับ</div>
          </div>
          <div className="summary-stat-box">
            <div className="summary-stat-val">×{Math.max(1, summary.maxCombo)}</div>
            <div className="summary-stat-lbl">คอมโบต่อเนื่องสูงสุด</div>
          </div>
        </div>

        <div className="dialog-actions">
          <button
            type="button"
            className="btn-start-primary full-width"
            onClick={() => {
              soundFX.playClick();
              onRestart();
            }}
          >
            วิ่งรอบใหม่เลย!
          </button>
          <button
            type="button"
            className="btn-wardrobe-pill full-width"
            onClick={() => {
              soundFX.playClick();
              onOpenWardrobe();
            }}
          >
            👗 ไปร้านค้าแต่งตัวละคร
          </button>
          <button
            type="button"
            className="btn-secondary-pill full-width"
            onClick={() => {
              soundFX.playClick();
              onHome();
            }}
          >
            กลับหน้าหลัก
          </button>
        </div>
      </div>
    </div>
  );
};

interface FeedbackToastProps {
  toast: ToastMessage | null;
}

export const FeedbackToast: React.FC<FeedbackToastProps> = ({ toast }) => {
  if (!toast) return null;
  return (
    <div key={toast.id} className={`feedback-toast tone-${toast.tone}`}>
      {toast.text}
    </div>
  );
};
