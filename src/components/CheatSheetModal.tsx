import React from 'react';
import { X } from 'lucide-react';
import { CHEAT_SHEET_CHAPTERS } from '../data/questions';
import { soundFX } from '../utils/audio';

interface CheatSheetModalProps {
  onClose: () => void;
}

export const CheatSheetModal: React.FC<CheatSheetModalProps> = ({ onClose }) => {
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card modal-wide" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <span className="pill-badge">+ MATH CHEAT SHEET (5 CHAPTERS)</span>
            <h2 className="modal-title">สรุปสูตรน่ารักๆ ก่อนลงสนาม</h2>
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

        <div className="cheat-sheet-list">
          {CHEAT_SHEET_CHAPTERS.map((ch) => (
            <div key={ch.chapter} className="cheat-chapter-card">
              <div className="cheat-chapter-top">
                <div className="cheat-number-circle">{ch.chapter}</div>
                <div className="cheat-chapter-headings">
                  <div className="cheat-chapter-title">{ch.title}</div>
                  <div className="cheat-chapter-sub">
                    {ch.badge} • {ch.range}
                  </div>
                </div>
              </div>

              <ul className="cheat-formula-list">
                {ch.formulas.map((f, i) => (
                  <li key={i}>{f}</li>
                ))}
              </ul>

              <div className="cheat-tip-box">✦ {ch.tip}</div>
            </div>
          ))}
        </div>

        <div className="modal-footer">
          <button
            type="button"
            className="btn-start-primary full-width"
            onClick={() => {
              soundFX.playClick();
              onClose();
            }}
          >
            จำสูตรครบแล้ว พร้อมวิ่งเลย!
          </button>
        </div>
      </div>
    </div>
  );
};
