import React from 'react';
import { ChevronDown, ChevronUp, Info } from 'lucide-react';

export default function NoticeBanner({ isOpen, onToggle }) {
  return (
    <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-3 sm:p-3.5 text-xs text-slate-800 transition-all">
      <div
        className="flex items-center justify-between cursor-pointer select-none"
        onClick={onToggle}
      >
        <div className="flex items-center space-x-2 font-bold text-[#006838] text-xs sm:text-sm">
          <Info className="w-4 h-4 shrink-0" />
          <span>보관 기간 안내</span>
        </div>
        <button className="text-[#006838] p-1" aria-label="공지 접기/펼치기">
          {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
      </div>

      {isOpen && (
        <div className="mt-2 pt-2 border-t border-emerald-200/70 text-xs sm:text-[13px] leading-relaxed text-slate-700">
          습득물은 접수일로부터 14일간 보관 단과대학에서 보관합니다. 기간이 지나면 폐기될 수 있으니 기한 안에 찾아가 주세요.
        </div>
      )}
    </div>
  );
}
