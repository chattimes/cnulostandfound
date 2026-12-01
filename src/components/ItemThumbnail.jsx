import React from 'react';
import {
  CreditCard,
  Headphones,
  Umbrella,
  BatteryCharging,
  Sparkles,
  Package,
  Lock
} from 'lucide-react';
import ItemIllustration from './ItemIllustration';

const ORIGINAL_ILLUSTRATION_IDS = new Set([
  "CNU-2024-1117-01",
  "CNU-2024-1117-02",
  "CNU-2024-1117-03",
  "CNU-2024-1117-04",
  "CNU-2024-1117-05",
  "CNU-2024-1117-06"
]);

function getCategoryIcon(category, sizeClass = "w-12 h-12") {
  const iconProps = { className: `${sizeClass} text-slate-600`, strokeWidth: 1.6 };
  switch (category) {
    case "지갑/카드":
      return <CreditCard {...iconProps} />;
    case "이어폰/전자기기":
      return <Headphones {...iconProps} />;
    case "우산":
      return <Umbrella {...iconProps} />;
    case "보조배터리/충전기":
      return <BatteryCharging {...iconProps} />;
    case "키링/액세서리":
      return <Sparkles {...iconProps} />;
    default:
      return <Package {...iconProps} />;
  }
}

export default function ItemThumbnail({ item, className = "", isDetail = false, compact = false }) {
  // 작은 썸네일(채팅 첨부 등)에서는 가림 안내 글자가 잘려 보이므로 자물쇠 아이콘만 보여 준다.
  if (compact && item.isBlurred) {
    return (
      <div
        className={`w-full h-full bg-slate-800 text-white flex items-center justify-center select-none ${className}`}
        role="img"
        aria-label="개인정보 보호 가림"
      >
        <Lock className="w-4 h-4" />
      </div>
    );
  }

  if (ORIGINAL_ILLUSTRATION_IDS.has(item.id)) {
    return <ItemIllustration item={item} className={className} isDetail={isDetail} />;
  }

  const { category, isBlurred } = item;

  if (compact) {
    return (
      <div className={`w-full h-full bg-slate-100 flex items-center justify-center select-none ${className}`}>
        {getCategoryIcon(category, "w-5 h-5")}
      </div>
    );
  }

  return (
    <div className={`relative w-full h-full rounded-xl overflow-hidden bg-slate-100 flex items-center justify-center p-2 select-none ${className}`}>
      <div className={`flex items-center justify-center ${isBlurred ? 'blur-md scale-105' : ''}`}>
        <div className="w-20 h-20 rounded-2xl bg-white border border-slate-200 flex items-center justify-center">
          {getCategoryIcon(category)}
        </div>
      </div>

      {isBlurred && (
        <div className="absolute inset-0 bg-slate-900/65 flex flex-col items-center justify-center p-3 text-center z-10">
          <div className="w-8 h-8 rounded-full bg-white/15 border border-white/30 flex items-center justify-center mb-1 text-white">
            <Lock className="w-4 h-4" />
          </div>
          <span className="text-caption font-bold text-white">개인정보 보호 가림</span>
          <span className="text-caption text-slate-200 mt-0.5 leading-tight">
            {isDetail ? "카드번호·학생증 사진 마스킹 완료 (본인 인증 후 해제)" : "관리자 확인 후 열람 가능"}
          </span>
        </div>
      )}
    </div>
  );
}
