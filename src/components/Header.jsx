import React from 'react';
import {
  Search, MessageCircleQuestion, BellRing, LogOut
} from 'lucide-react';

export default function Header({
  activeTab,
  setActiveTab,
  isAdminRoute,
  adminCollege,
  onAdminLogout,
  onLogoClick
}) {
  return (
    <header className="bg-[#006838] text-white sticky top-0 z-40 border-b border-[#00522c]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between min-h-[72px] py-2 gap-3">
          {/* Left: CNU Logo & Title */}
          <div
            className="flex items-center space-x-3 cursor-pointer select-none min-w-0"
            onClick={onLogoClick}
          >
            <div className="w-10 h-10 rounded-full bg-white p-1 flex items-center justify-center shrink-0 overflow-hidden">
              <img
                src="/cnu_symbol.svg"
                onError={(e) => {
                  e.currentTarget.src = './cnu_symbol.svg';
                }}
                alt="전남대학교 심볼 마크"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="min-w-0 flex flex-col">
              <span className="font-bold text-body-sm sm:text-card-title tracking-tight truncate">
                전남대 통합 분실물 센터
              </span>
              {isAdminRoute && adminCollege && (
                <span className="sm:hidden text-caption font-medium text-white/85 leading-tight truncate">
                  {adminCollege} 관리자
                </span>
              )}
            </div>
          </div>

          {/* Right / Center: Student Menu Tabs OR Admin Header Controls */}
          {isAdminRoute ? (
            <div className="flex items-center space-x-2.5 shrink-0">
              {adminCollege && (
                <span className="hidden sm:inline-flex items-center whitespace-nowrap text-caption lg:text-body-sm font-bold bg-[#004d2a] px-3.5 py-2 rounded-lg border border-white/15">
                  {adminCollege} 관리자
                </span>
              )}
              <button
                onClick={onAdminLogout}
                className="shrink-0 whitespace-nowrap min-h-[44px] px-4 py-2 rounded-lg bg-white text-[#006838] hover:bg-slate-100 text-caption lg:text-body-sm font-bold transition flex items-center space-x-1.5"
              >
                <LogOut className="w-4 h-4" />
                <span>나가기</span>
              </button>
            </div>
          ) : (
            <nav className="hidden md:flex items-center space-x-1.5 bg-[#004d2a] p-1.5 rounded-xl border border-white/10 shrink-0">
              <button
                onClick={() => setActiveTab("search")}
                className={`min-h-[44px] px-4 py-2 rounded-lg text-caption lg:text-body-sm font-bold transition flex items-center space-x-2 whitespace-nowrap ${
                  activeTab === "search"
                    ? 'bg-white text-[#006838]'
                    : 'text-white/90 hover:text-white hover:bg-white/10'
                }`}
              >
                <Search className="w-4 h-4 shrink-0" />
                <span>분실물 찾기</span>
              </button>

              <button
                onClick={() => setActiveTab("chat")}
                className={`min-h-[44px] px-4 py-2 rounded-lg text-caption lg:text-body-sm font-bold transition flex items-center space-x-2 whitespace-nowrap ${
                  activeTab === "chat"
                    ? 'bg-white text-[#006838]'
                    : 'text-white/90 hover:text-white hover:bg-white/10'
                }`}
              >
                <MessageCircleQuestion className="w-4 h-4 shrink-0" />
                <span>관리자 1:1 채팅</span>
              </button>

              <button
                onClick={() => setActiveTab("guide")}
                className={`min-h-[44px] px-4 py-2 rounded-lg text-caption lg:text-body-sm font-bold transition flex items-center space-x-2 whitespace-nowrap ${
                  activeTab === "guide"
                    ? 'bg-white text-[#006838]'
                    : 'text-white/90 hover:text-white hover:bg-white/10'
                }`}
              >
                <BellRing className="w-4 h-4 shrink-0" />
                <span>습득물 안내 &amp; 입고알림</span>
              </button>
            </nav>
          )}
        </div>
      </div>
    </header>
  );
}
