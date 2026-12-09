import React, { useState } from 'react';
import { Check, Lock, Moon, RotateCw, ShoppingBag, Sparkles, Sun, X } from 'lucide-react';
import {
  COSMETIC_ITEMS,
  getCosmeticById,
  getRarityLabel,
} from '../data/cosmetics';
import {
  CharacterLoadout,
  CosmeticCategory,
  CosmeticItemMeta,
  EffectId,
  HairColorId,
  HeadwearId,
  OutfitId,
  TimeModeId,
} from '../types';
import { soundFX } from '../utils/audio';

interface WardrobeShopOverlayProps {
  coins: number;
  ownedItems: string[];
  equipped: CharacterLoadout;
  previewLoadout: CharacterLoadout;
  isNightNow: boolean;
  timeMode: TimeModeId;
  onCycleTimeMode: () => void;
  onPreviewChange: (next: CharacterLoadout) => void;
  onEquipOwned: (category: CosmeticCategory, itemId: string) => void;
  onBuyItem: (item: CosmeticItemMeta) => void;
  onSpinCharacter: () => void;
  onClose: () => void;
}

const CATEGORY_TABS: { id: CosmeticCategory; label: string; emoji: string }[] = [
  { id: 'headwear', label: 'หมวก & หู', emoji: '👑' },
  { id: 'outfit', label: 'เสื้อผ้า', emoji: '👕' },
  { id: 'hairColor', label: 'สีผม', emoji: '🎨' },
  { id: 'effect', label: 'ปีก & เอฟเฟกต์', emoji: '✨' },
];

export const WardrobeShopOverlay: React.FC<WardrobeShopOverlayProps> = ({
  coins,
  ownedItems,
  equipped,
  previewLoadout,
  isNightNow,
  timeMode,
  onCycleTimeMode,
  onPreviewChange,
  onEquipOwned,
  onBuyItem,
  onSpinCharacter,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<CosmeticCategory>('outfit');
  const [filterOwnedOnly, setFilterOwnedOnly] = useState<boolean>(false);

  const itemsInTab = COSMETIC_ITEMS.filter((item) => {
    if (item.category !== activeTab) return false;
    if (filterOwnedOnly && !ownedItems.includes(item.id)) return false;
    return true;
  });

  // Check if user is currently previewing any unowned shop item
  const unownedPreviewItems = (Object.keys(previewLoadout) as CosmeticCategory[])
    .map((cat) => {
      const id =
        cat === 'headwear'
          ? previewLoadout.headwear
          : cat === 'outfit'
          ? previewLoadout.outfit
          : cat === 'hairColor'
          ? previewLoadout.hairColor
          : previewLoadout.effect;
      if (!ownedItems.includes(id)) {
        return getCosmeticById(id);
      }
      return undefined;
    })
    .filter((x): x is CosmeticItemMeta => Boolean(x));

  const applyToPreview = (category: CosmeticCategory, id: string) => {
    const next: CharacterLoadout = { ...previewLoadout };
    if (category === 'headwear') next.headwear = id as HeadwearId;
    if (category === 'outfit') next.outfit = id as OutfitId;
    if (category === 'hairColor') next.hairColor = id as HairColorId;
    if (category === 'effect') next.effect = id as EffectId;
    onPreviewChange(next);
  };

  const handleCardClick = (item: CosmeticItemMeta) => {
    soundFX.playClick();
    const isOwned = ownedItems.includes(item.id);
    applyToPreview(item.category, item.id);
    if (isOwned) {
      onEquipOwned(item.category, item.id);
    }
  };

  return (
    <div className="wardrobe-studio-layer">
      {/* Left 3D Character Stage Controls */}
      <div className="wardrobe-stage-controls">
        <div className="stage-floating-bar">
          <div className="stage-btn-row">
            <button
              type="button"
              className="stage-spin-btn"
              onClick={() => {
                soundFX.playClick();
                onSpinCharacter();
              }}
            >
              <RotateCw size={16} />
              <span>หมุนดูตัวละคร 360°</span>
            </button>

            <button
              type="button"
              className="stage-spin-btn"
              onClick={() => {
                soundFX.playClick();
                onCycleTimeMode();
              }}
            >
              {isNightNow ? <Moon size={15} /> : <Sun size={15} />}
              <span>
                {timeMode === 'night'
                  ? 'ไฟกลางคืน'
                  : timeMode === 'day'
                  ? 'ไฟกลางวัน'
                  : 'สลับ 1 นาที'}
              </span>
            </button>
          </div>

          {unownedPreviewItems.length > 0 && (
            <div className="stage-tryon-banner">
              <span>
                กำลังลองใส่: <strong>{unownedPreviewItems[0].title}</strong>
              </span>
              <button
                type="button"
                className="stage-quick-buy-btn"
                onClick={() => onBuyItem(unownedPreviewItems[0])}
              >
                ซื้อเลย 🪙 {unownedPreviewItems[0].price}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Right Wardrobe & Cosmetics Shop Card */}
      <div className="wardrobe-panel-card">
        <div className="wardrobe-header">
          <div>
            <span className="pill-badge">✦ 3D WARDROBE & FASHION SHOP</span>
            <h2 className="wardrobe-title">แต่งตัวละคร & ร้านค้า</h2>
          </div>

          <div className="wardrobe-header-right">
            <div className="coin-wallet-pill">
              <span>🪙</span>
              <strong>{coins.toLocaleString()}</strong>
            </div>
            <button
              type="button"
              className="icon-close-btn"
              aria-label="Close Wardrobe"
              onClick={() => {
                soundFX.playClick();
                onClose();
              }}
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* 4 Category Tabs */}
        <div className="wardrobe-tabs">
          {CATEGORY_TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                className={`wardrobe-tab-btn ${active ? 'active' : ''}`}
                onClick={() => {
                  soundFX.playClick();
                  setActiveTab(tab.id);
                }}
              >
                <span>{tab.emoji}</span>
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Sub-filter row */}
        <div className="wardrobe-filter-row">
          <span className="wardrobe-hint-text">
            คลิกที่ไอเทมเพื่อลองสวมใส่บนตัวละคร 3D ได้เลย!
          </span>
          <div className="wardrobe-filter-pills">
            <button
              type="button"
              className={`mini-filter-pill ${!filterOwnedOnly ? 'active' : ''}`}
              onClick={() => setFilterOwnedOnly(false)}
            >
              ร้านค้าทั้งหมด
            </button>
            <button
              type="button"
              className={`mini-filter-pill ${filterOwnedOnly ? 'active' : ''}`}
              onClick={() => setFilterOwnedOnly(true)}
            >
              ที่มีแล้ว
            </button>
          </div>
        </div>

        {/* Items Grid */}
        <div className="cosmetics-grid">
          {itemsInTab.map((item) => {
            const isOwned = ownedItems.includes(item.id);
            const isEquipped =
              equipped[item.category] === item.id && isOwned;
            const isPreviewed = previewLoadout[item.category] === item.id;
            const canAfford = coins >= item.price;

            return (
              <div
                key={item.id}
                className={`cosmetic-card rarity-${item.rarity} ${
                  isPreviewed ? 'previewing' : ''
                } ${isEquipped ? 'equipped' : ''}`}
                onClick={() => handleCardClick(item)}
              >
                <div className="cosmetic-card-top">
                  <div
                    className="cosmetic-swatch"
                    style={{
                      background: item.secondaryColor
                        ? `linear-gradient(135deg, ${item.previewColor} 50%, ${item.secondaryColor} 50%)`
                        : item.previewColor,
                    }}
                  />
                  <span className={`rarity-pill rarity-${item.rarity}`}>
                    {getRarityLabel(item.rarity)}
                  </span>
                </div>

                <div className="cosmetic-title">{item.title}</div>
                <div className="cosmetic-sub">{item.subtitle}</div>

                {item.effectTag && (
                  <div className="cosmetic-effect-badge">
                    <Sparkles size={12} />
                    <span>{item.effectTag}</span>
                  </div>
                )}

                <div className="cosmetic-card-footer">
                  {isEquipped ? (
                    <span className="status-equipped-btn">
                      <Check size={14} /> สวมใส่อยู่
                    </span>
                  ) : isOwned ? (
                    <button
                      type="button"
                      className="btn-equip-item"
                      onClick={(e) => {
                        e.stopPropagation();
                        soundFX.playClick();
                        applyToPreview(item.category, item.id);
                        onEquipOwned(item.category, item.id);
                      }}
                    >
                      สวมใส่เลย
                    </button>
                  ) : (
                    <button
                      type="button"
                      className={`btn-buy-item ${!canAfford ? 'insufficient' : ''}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        applyToPreview(item.category, item.id);
                        onBuyItem(item);
                      }}
                    >
                      {canAfford ? <ShoppingBag size={14} /> : <Lock size={13} />}
                      <span>ซื้อ 🪙 {item.price}</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="wardrobe-footer">
          <div className="wardrobe-earn-tip">
            💡 วิ่งเก็บดาว (+5 🪙) และตอบโจทย์ถูก (+15~25 🪙) เพื่อสะสมเหรียญซื้อชุดแรร์!
          </div>
          <button
            type="button"
            className="btn-start-primary"
            style={{ padding: '0 24px', flex: 'unset' }}
            onClick={() => {
              soundFX.playClick();
              onClose();
            }}
          >
            พร้อมลุย!
          </button>
        </div>
      </div>
    </div>
  );
};
