import React from 'react';
import {
  X, AlignLeft, CheckCheck, MessageSquare, Building
} from 'lucide-react';
import ItemThumbnail from './ItemThumbnail';
import { formatDaysRemainingLabel } from '../utils/dateUtils';

export default function ItemDetailModal({ item, onClose, onClaim }) {
  if (!item) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="w-full sm:max-w-2xl bg-white rounded-t-2xl sm:rounded-xl max-h-[92vh] flex flex-col overflow-hidden border border-slate-200">
        {/* Modal Header */}
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between sticky top-0 bg-white z-20">
          <div className="flex items-center space-x-2 flex-wrap gap-y-1">
            <span className="text-caption font-bold bg-slate-100 text-slate-700 px-2.5 py-0.5 rounded-md">
              {item.id}
            </span>
            <span className={`text-caption font-bold px-2.5 py-0.5 rounded-full ${
              item.status === "반환완료"
                ? 'bg-slate-800 text-white'
                : item.daysRemaining <= 5
                ? 'bg-rose-100 text-rose-700'
                : 'bg-slate-100 text-slate-800'
            }`}>
              {item.status === "반환완료" ? "수령 완료됨" : formatDaysRemainingLabel(item.daysRemaining, "보관 만료")}
            </span>
            <span className="text-caption font-medium text-slate-600 bg-slate-100 px-2.5 py-0.5 rounded-md">
              {item.category}
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-3 shrink-0 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition"
            aria-label="닫기"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="overflow-y-auto p-5 sm:p-6 space-y-5">
          {/* Top Illustration */}
          <div className="w-full h-56 sm:h-64 rounded-xl overflow-hidden bg-slate-100 border border-slate-200">
            <ItemThumbnail item={item} isDetail={true} />
          </div>

          {/* Title & Storage Badge */}
          <div>
            <span className="text-caption font-bold text-slate-700 bg-slate-100 px-2.5 py-1 rounded-md border border-slate-200">
              {item.storageHub} 보관
            </span>
            <h2 className="text-card-title lg:text-2xl font-bold text-slate-900 mt-2.5 leading-snug">
              {item.title}
            </h2>
          </div>

          {/* Specification Table */}
          <div className="space-y-2.5 bg-slate-50 rounded-xl p-4 border border-slate-200 text-body-sm lg:text-body-lg">
            <div className="flex justify-between items-start gap-4">
              <span className="text-slate-500 font-medium shrink-0">습득 장소</span>
              <span className="text-slate-900 font-bold text-right">{item.place}</span>
            </div>
            <div className="flex justify-between items-start gap-4">
              <span className="text-slate-500 font-medium shrink-0">접수 일시</span>
              <span className="text-slate-900 font-bold text-right">{item.foundDate}</span>
            </div>
            <div className="flex justify-between items-start gap-4 pt-2 border-t border-slate-200">
              <span className="text-slate-500 font-medium shrink-0 flex items-center gap-1.5">
                <Building className="w-4 h-4 text-slate-600" />
                보관 장소
              </span>
              <span className="text-slate-900 font-bold text-right">
                {item.storageHub}에서 보관 중입니다
              </span>
            </div>
          </div>

          {/* Detailed Description */}
          <div>
            <h3 className="text-body-sm lg:text-body-lg font-bold text-slate-800 mb-1.5 flex items-center gap-1.5">
              <AlignLeft className="w-4 h-4 text-slate-600" />
              물품 세부 특징 및 상태
            </h3>
            <p className="text-body-sm lg:text-body-lg text-slate-700 bg-slate-50 p-4 rounded-xl border border-slate-200 leading-relaxed">
              {item.description}
            </p>
          </div>

          {/* Caution / How to Claim */}
          <div className="bg-amber-50 rounded-xl p-4 border border-amber-200 text-body-sm lg:text-body-lg text-amber-950 leading-relaxed">
            <strong className="font-bold flex items-center gap-1.5 mb-1.5">
              <CheckCheck className="w-4 h-4 text-amber-700" />
              수령 및 본인 확인 안내
            </strong>
            {item.caution}
          </div>
        </div>

        {/* Modal Footer CTA Button */}
        <div className="p-4 sm:p-5 border-t border-slate-200 bg-white sticky bottom-0">
          <button
            onClick={() => onClaim(item)}
            className="w-full py-3 bg-[#006838] hover:bg-[#004d2a] text-white rounded-lg font-bold text-body-sm lg:text-body-lg transition flex items-center justify-center space-x-2"
          >
            <MessageSquare className="w-4 h-4" />
            <span>이 물건 내 것 같아요 ({item.storageHub} 담당자 채팅하기)</span>
          </button>
        </div>
      </div>
    </div>
  );
}
