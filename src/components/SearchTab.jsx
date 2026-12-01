import React from 'react';
import {
  Search, XCircle, Building2, LayoutGrid, MapPin,
  RotateCcw, SearchX, BellPlus, Clock, Building, ChevronRight,
  CreditCard, Headphones, Umbrella, BatteryCharging, Sparkles, Box, CheckCircle2
} from 'lucide-react';
import { CATEGORIES } from '../data/mockData';
import { COLLEGES } from '../data/colleges';
import { formatDaysRemainingLabel } from '../utils/dateUtils';
import ItemThumbnail from './ItemThumbnail';

export default function SearchTab({
  searchQuery,
  setSearchQuery,
  selectedHub,
  setSelectedHub,
  selectedCategory,
  setSelectedCategory,
  filteredItems,
  onSelectItem,
  onGoToGuide
}) {
  const getCategoryIcon = (cat) => {
    switch (cat) {
      case "지갑/카드": return <CreditCard className="w-4 h-4" />;
      case "이어폰/전자기기": return <Headphones className="w-4 h-4" />;
      case "우산": return <Umbrella className="w-4 h-4" />;
      case "보조배터리/충전기": return <BatteryCharging className="w-4 h-4" />;
      case "키링/액세서리": return <Sparkles className="w-4 h-4" />;
      default: return <Box className="w-4 h-4" />;
    }
  };

  const hasFilterActive = selectedHub !== "전체" || selectedCategory !== "전체" || searchQuery !== "";

  return (
    <div className="space-y-6">
      {/* Hero Heading & Search + Filter Box */}
      <div className="bg-white rounded-xl p-5 sm:p-6 border border-slate-200 space-y-4">
        <h1 className="text-2xl sm:text-section-title lg:text-hero-title font-bold text-slate-900">
          무엇을 잃어버리셨나요?
        </h1>

        {/* Search Input */}
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
            <Search className="w-5 h-5" />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="물품명, 분실 위치 검색 (예: 지갑, 에어팟, 우산, 춘식이, 백도)"
            className="w-full pl-12 pr-10 py-3 min-h-[52px] bg-slate-50 border border-slate-200 rounded-lg text-body-sm lg:text-body-lg placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#006838] focus:border-transparent"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600"
              aria-label="검색어 지우기"
            >
              <XCircle className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* College Select Dropdown */}
        <div>
          <label htmlFor="search-college-select" className="text-body-sm lg:text-body-lg font-bold text-slate-700 mb-1.5 flex items-center gap-1.5">
            <Building2 className="w-4 h-4 text-slate-500" />
            단과대학
          </label>
          <div className="bg-slate-50 px-3.5 py-2.5 rounded-lg border border-slate-200">
            <select
              id="search-college-select"
              value={selectedHub}
              onChange={(e) => setSelectedHub(e.target.value)}
              className="w-full text-body-sm lg:text-body-lg font-medium text-slate-800 bg-transparent focus:outline-none cursor-pointer"
            >
              <option value="전체">전체 단과대</option>
              {COLLEGES.map((college) => (
                <option key={college} value={college}>{college}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Category Chips */}
        <div>
          <div className="text-body-sm lg:text-body-lg font-bold text-slate-700 mb-1.5 flex items-center gap-1.5">
            <LayoutGrid className="w-4 h-4 text-slate-500" />
            물품 카테고리
          </div>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2.5 rounded-full text-body-sm lg:text-body-lg font-medium transition flex items-center space-x-1.5 border ${
                    isSelected
                      ? 'bg-[#006838] text-white border-[#006838]'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  {getCategoryIcon(cat)}
                  <span>{cat}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* List Header & Count */}
      <div className="flex items-center justify-between px-1">
        <div className="text-card-title lg:text-section-title font-bold text-slate-900 flex items-center space-x-2">
          <span>보관 중인 습득물</span>
          <span className="bg-slate-200 text-slate-800 px-2.5 py-0.5 rounded-full text-body-sm lg:text-body-lg font-bold">
            {filteredItems.filter((it) => it.status !== "반환완료" && it.status !== "폐기됨").length}건
          </span>
        </div>
        {hasFilterActive && (
          <button
            onClick={() => {
              setSelectedHub("전체");
              setSelectedCategory("전체");
              setSearchQuery("");
            }}
            className="min-h-[44px] text-body-sm lg:text-body-lg text-[#006838] hover:underline flex items-center space-x-1 font-medium"
          >
            <RotateCcw className="w-4 h-4" />
            <span>필터 초기화</span>
          </button>
        )}
      </div>

      {/* Card Grid */}
      {filteredItems.length === 0 ? (
        <div className="bg-white rounded-xl p-10 text-center border border-slate-200 my-4">
          <div className="w-14 h-14 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-3 text-slate-400">
            <SearchX className="w-7 h-7" />
          </div>
          <h3 className="text-body-lg lg:text-card-title font-bold text-slate-800">조건에 맞는 습득물이 없습니다</h3>
          <p className="text-body-sm lg:text-body-lg text-slate-500 mt-1 max-w-md mx-auto">
            검색어나 필터를 변경해 보시거나, [습득물 안내 & 입고알림] 탭에서 입고 알림을 신청해 주세요.
          </p>
          <button
            onClick={onGoToGuide}
            className="mt-4 px-5 py-2.5 bg-[#006838] text-white rounded-lg text-body-sm lg:text-body-lg font-bold hover:bg-[#004d2a] transition inline-flex items-center space-x-1.5"
          >
            <BellPlus className="w-4 h-4" />
            <span>입고 알림 신청하기</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredItems.map((item) => {
            const isUrgent = item.daysRemaining <= 5 && item.status !== "반환완료" && item.status !== "폐기됨";
            const isReturned = item.status === "반환완료";
            const isDisposed = item.status === "폐기됨";

            return (
              <div
                key={item.id}
                onClick={() => onSelectItem(item)}
                className={`bg-white rounded-xl p-4 border transition cursor-pointer flex flex-col justify-between group overflow-hidden ${
                  isReturned
                    ? 'opacity-80 border-slate-200 bg-slate-50'
                    : isDisposed
                    ? 'opacity-60 border-rose-200'
                    : 'border-slate-200 hover:border-[#006838]'
                }`}
              >
                <div>
                  {/* Top Illustration */}
                  <div className="w-full aspect-[4/3] rounded-lg overflow-hidden bg-slate-100 relative mb-3 border border-slate-200">
                    <ItemThumbnail item={item} />

                    {/* Category Badge */}
                    <div className="absolute top-2 left-2 z-20">
                      <span className="text-caption font-semibold text-slate-700 bg-white px-2.5 py-0.5 rounded-md border border-slate-200">
                        {item.category}
                      </span>
                    </div>

                    {/* Status / D-day Badge */}
                    <div className="absolute top-2 right-2 z-20">
                      {isReturned ? (
                        <span className="text-caption font-bold px-2.5 py-0.5 rounded-full bg-slate-800 text-white flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          반환 완료
                        </span>
                      ) : isDisposed ? (
                        <span className="text-caption font-bold px-2.5 py-0.5 rounded-full bg-rose-600 text-white">
                          폐기됨
                        </span>
                      ) : (
                        <span className={`text-caption font-bold px-2.5 py-0.5 rounded-full flex items-center space-x-1 border ${
                          isUrgent
                            ? 'bg-rose-600 text-white border-rose-600'
                            : 'bg-white text-slate-800 border-slate-200'
                        }`}>
                          <Clock className="w-3.5 h-3.5" />
                          <span>{formatDaysRemainingLabel(item.daysRemaining)}</span>
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Card Title */}
                  <h3 className="font-bold text-body-lg lg:text-card-title text-slate-900 line-clamp-2 leading-snug group-hover:text-[#006838] transition">
                    {item.title}
                  </h3>

                  {/* Place & Date */}
                  <div className="flex items-center space-x-1.5 text-caption lg:text-body-sm text-slate-600 mt-2">
                    <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
                    <span className="truncate">{item.place}</span>
                    <span className="text-slate-300">·</span>
                    <span className="shrink-0">{item.foundDate.slice(5)}</span>
                  </div>
                </div>

                {/* Storage College Footer */}
                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                  <span className="text-caption lg:text-body-sm font-semibold text-slate-800 flex items-center space-x-1.5 min-w-0">
                    <Building className="w-4 h-4 text-slate-500 shrink-0" />
                    <span className="truncate">{item.storageHub} 보관</span>
                  </span>
                  <span className="text-caption lg:text-body-sm text-[#006838] font-bold flex items-center shrink-0">
                    상세보기 <ChevronRight className="w-4 h-4 ml-0.5" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
