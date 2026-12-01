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
        <div className="bg-white rounded-xl p-6 border border-slate-200 space-y-4">
          <div className="flex items-center space-x-2.5">
            <div className="w-9 h-9 rounded-lg bg-rose-50 text-rose-600 border border-rose-200 flex items-center justify-center">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <h2 className="text-card-title lg:text-section-title font-bold text-slate-900">
              물건을 주우셨나요? (습득자 안내)
            </h2>
          </div>

          <div className="bg-rose-50 border border-rose-200 rounded-xl p-4 text-body-sm lg:text-body-lg text-rose-900 leading-relaxed space-y-2">
            <p className="font-bold flex items-center gap-1.5 text-rose-700">
              <ShieldX className="w-4 h-4 shrink-0" />
              에브리타임에 학생증/카드 원본 사진을 올리지 마세요!
            </p>
            <p className="text-rose-800 leading-relaxed">
              이름, 얼굴, 학번, 카드번호가 노출된 게시물은 개인정보 침해 및 도용 위험이 있습니다.
            </p>
          </div>

          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 flex items-start space-x-3">
            <Building className="w-5 h-5 text-slate-600 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="text-body-lg lg:text-card-title font-bold text-slate-900">습득물 인계 방법</p>
              <p className="text-body-sm lg:text-body-lg text-slate-700 leading-relaxed">
                주운 곳에서 가까운 단과대학에 맡겨 주세요. 담당자가 확인한 뒤 등록합니다.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Right Column (6 Cols): 입고 알림 신청 */}
      <div className="lg:col-span-6 space-y-4">
        <div className="bg-white rounded-xl p-6 border border-slate-200 space-y-4">
          <div className="flex items-center space-x-2.5 pb-3 border-b border-slate-200">
            <div className="w-9 h-9 rounded-lg bg-slate-100 text-slate-700 border border-slate-200 flex items-center justify-center">
              <BellRing className="w-5 h-5" />
            </div>
            <h2 className="text-card-title lg:text-section-title font-bold text-slate-900">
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
              <label className="block text-body-sm lg:text-body-lg font-bold text-slate-700 mb-1.5">물품 카테고리 *</label>
              <select required className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5 text-body-sm lg:text-body-lg font-medium focus:ring-2 focus:ring-[#006838] focus:outline-none">
                <option value="">카테고리를 선택하세요</option>
                {CATEGORIES.filter(c => c !== "전체").map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-body-sm lg:text-body-lg font-bold text-slate-700 mb-1.5">물품 상세 특징 키워드 *</label>
              <input
                type="text"
                required
                placeholder="예: 노란색 실리콘 에어팟 케이스, 철가루 방지 스티커"
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 text-body-sm lg:text-body-lg focus:ring-2 focus:ring-[#006838] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-body-sm lg:text-body-lg font-bold text-slate-700 mb-1.5">분실 예상 단과대</label>
              <select className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5 text-body-sm lg:text-body-lg font-medium focus:ring-2 focus:ring-[#006838] focus:outline-none">
                <option value="">전체/잘 모름</option>
                {COLLEGES.map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-body-sm lg:text-body-lg font-bold text-slate-700 mb-1.5">
                알림 받을 연락처 또는 카카오톡 (선택)
              </label>
              <input
                type="text"
                placeholder="010-0000-0000 (알림 발송 후 14일 뒤 영구 파기)"
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 text-body-sm lg:text-body-lg focus:ring-2 focus:ring-[#006838] focus:outline-none"
              />
              <span className="text-caption text-slate-500 mt-1.5 block">
                * 개인정보보호법에 의거하여 알림 발송 목적 외에는 절대 사용되지 않습니다.
              </span>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-[#006838] hover:bg-[#004d2a] text-white rounded-lg text-body-sm lg:text-body-lg font-bold transition flex items-center justify-center space-x-2"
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
