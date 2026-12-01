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
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Left: CNU Logo & Title */}
          <div
            className="flex items-center space-x-3 cursor-pointer select-none"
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
            <span className="font-bold text-base sm:text-lg tracking-tight leading-tight">
              전남대 통합 분실물 센터
            </span>
          </div>

          {/* Right / Center: Student Menu Tabs OR Admin Header Controls */}
          {isAdminRoute ? (
            <div className="flex items-center space-x-3">
              {adminCollege && (
                <span className="text-sm font-bold bg-[#004d2a] px-3 py-1.5 rounded-lg border border-white/15">
                  {adminCollege} 관리자
                </span>
              )}
              <button
                onClick={onAdminLogout}
                className="px-3.5 py-2 rounded-lg bg-white text-[#006838] hover:bg-slate-100 text-sm font-bold transition flex items-center space-x-1.5"
              >
                <LogOut className="w-4 h-4" />
                <span>나가기</span>
              </button>
            </div>
          ) : (
            <nav className="hidden md:flex items-center space-x-1 bg-[#004d2a] p-1 rounded-xl border border-white/10">
              <button
                onClick={() => setActiveTab("search")}
                className={`px-4 py-2 rounded-lg text-sm font-bold transition flex items-center space-x-1.5 ${
                  activeTab === "search"
                    ? 'bg-white text-[#006838]'
                    : 'text-white/90 hover:text-white hover:bg-white/10'
                }`}
              >
                <Search className="w-4 h-4" />
                <span>분실물 찾기</span>
              </button>

              <button
                onClick={() => setActiveTab("chat")}
                className={`px-4 py-2 rounded-lg text-sm font-bold transition flex items-center space-x-1.5 ${
                  activeTab === "chat"
                    ? 'bg-white text-[#006838]'
                    : 'text-white/90 hover:text-white hover:bg-white/10'
                }`}
              >
                <MessageCircleQuestion className="w-4 h-4" />
                <span>관리자 1:1 채팅</span>
              </button>

              <button
                onClick={() => setActiveTab("guide")}
                className={`px-4 py-2 rounded-lg text-sm font-bold transition flex items-center space-x-1.5 ${
                  activeTab === "guide"
                    ? 'bg-white text-[#006838]'
                    : 'text-white/90 hover:text-white hover:bg-white/10'
                }`}
              >
                <BellRing className="w-4 h-4" />
                <span>습득물 안내 & 입고알림</span>
              </button>
            </nav>
          )}
        </div>
      </div>
    </header>
  );
}
