import React from 'react';
import { Search, MessageCircleQuestion, BellRing } from 'lucide-react';

export default function BottomNav({ activeTab, setActiveTab }) {
  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 w-full bg-white border-t border-slate-200 z-30 px-2 py-1.5 flex justify-around items-center">
      <button
        onClick={() => setActiveTab("search")}
        className={`flex-1 min-h-[52px] flex flex-col items-center justify-center py-1 transition ${
          activeTab === "search" ? 'text-[#006838] font-bold' : 'text-slate-600 hover:text-slate-900'
        }`}
      >
        <div className={`p-1.5 rounded-lg transition ${activeTab === "search" ? 'bg-emerald-50' : ''}`}>
          <Search className={`w-5 h-5 ${activeTab === "search" ? "text-[#006838]" : "text-slate-500"}`} />
        </div>
        <span className="text-nav-label font-semibold mt-0.5">분실물 찾기</span>
      </button>

      <button
        onClick={() => setActiveTab("chat")}
        className={`flex-1 min-h-[52px] flex flex-col items-center justify-center py-1 transition ${
          activeTab === "chat" ? 'text-[#006838] font-bold' : 'text-slate-600 hover:text-slate-900'
        }`}
      >
        <div className={`p-1.5 rounded-lg transition ${activeTab === "chat" ? 'bg-emerald-50' : ''}`}>
          <MessageCircleQuestion className={`w-5 h-5 ${activeTab === "chat" ? "text-[#006838]" : "text-slate-500"}`} />
        </div>
        <span className="text-nav-label font-semibold mt-0.5">관리자 1:1 채팅</span>
      </button>

      <button
        onClick={() => setActiveTab("guide")}
        className={`flex-1 min-h-[52px] flex flex-col items-center justify-center py-1 transition ${
          activeTab === "guide" ? 'text-[#006838] font-bold' : 'text-slate-600 hover:text-slate-900'
        }`}
      >
        <div className={`p-1.5 rounded-lg transition ${activeTab === "guide" ? 'bg-emerald-50' : ''}`}>
          <BellRing className={`w-5 h-5 ${activeTab === "guide" ? "text-[#006838]" : "text-slate-500"}`} />
        </div>
        <span className="text-nav-label font-semibold mt-0.5">습득물 안내 &amp; 알림</span>
      </button>
    </nav>
  );
}
