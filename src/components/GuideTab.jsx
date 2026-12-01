import React from 'react';
import {
  AlertTriangle, ShieldX, BellRing, CheckCircle, Building
} from 'lucide-react';
import { CATEGORIES } from '../data/mockData';
import { COLLEGES } from '../data/colleges';

export default function GuideTab({ onAlertSubmit }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Left Column (6 Cols): 습득자용 인계 가이드 */}
      <div className="lg:col-span-6 space-y-4">
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center font-bold">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <h2 className="text-sm sm:text-base font-bold text-slate-900">
              물건을 주우셨나요? (습득자 안내)
            </h2>
          </div>

          <div className="bg-rose-50 border border-rose-200 rounded-2xl p-4 text-xs text-rose-900 leading-relaxed space-y-2">
            <p className="font-bold flex items-center gap-1.5 text-rose-700 text-xs sm:text-sm">
              <ShieldX className="w-4 h-4 shrink-0" />
              에브리타임에 학생증/카드 원본 사진을 올리지 마세요!
            </p>
            <p className="text-xs text-rose-800 leading-relaxed">
              이름, 얼굴, 학번, 카드번호가 노출된 게시물은 개인정보 침해 및 도용 위험이 있습니다.
            </p>
          </div>

          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 flex items-start space-x-3">
            <Building className="w-5 h-5 text-[#006838] shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="text-sm font-bold text-slate-900">습득물 인계 방법</p>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                주운 곳에서 가까운 단과대학에 맡겨 주세요. 담당자가 확인한 뒤 등록합니다.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Right Column (6 Cols): 입고 알림 신청 */}
      <div className="lg:col-span-6 space-y-4">
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center space-x-2.5 pb-3 border-b border-slate-100">
            <div className="w-8 h-8 rounded-xl bg-emerald-100 text-[#006838] flex items-center justify-center font-bold">
              <BellRing className="w-5 h-5" />
            </div>
            <h2 className="text-sm sm:text-base font-bold text-slate-900">
              키워드 입고 알림 신청
            </h2>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              onAlertSubmit();
              e.currentTarget.reset();
            }}
            className="space-y-4"
          >
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">물품 카테고리 *</label>
              <select required className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-3.5 py-2.5 text-xs font-medium focus:ring-2 focus:ring-[#006838] focus:outline-none">
                <option value="">카테고리를 선택하세요</option>
                {CATEGORIES.filter(c => c !== "전체").map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">물품 상세 특징 키워드 *</label>
              <input
                type="text"
                required
                placeholder="예: 노란색 실리콘 에어팟 케이스, 철가루 방지 스티커"
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-2.5 text-xs focus:ring-2 focus:ring-[#006838] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">분실 예상 단과대</label>
              <select className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-3.5 py-2.5 text-xs font-medium focus:ring-2 focus:ring-[#006838] focus:outline-none">
                <option value="">전체/잘 모름</option>
                {COLLEGES.map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                알림 받을 연락처 또는 카카오톡 (선택)
              </label>
              <input
                type="text"
                placeholder="010-0000-0000 (알림 발송 후 14일 뒤 영구 파기)"
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-2.5 text-xs focus:ring-2 focus:ring-[#006838] focus:outline-none"
              />
              <span className="text-[11px] text-slate-500 mt-1 block">
                * 개인정보보호법에 의거하여 알림 발송 목적 외에는 절대 사용되지 않습니다.
              </span>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-[#006838] hover:bg-[#00874a] text-white rounded-2xl text-xs sm:text-sm font-bold transition flex items-center justify-center space-x-2"
            >
              <CheckCircle className="w-4 h-4" />
              <span>입고 알림 등록하기</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
