import React, { useRef, useEffect } from 'react';
import {
  X, ShieldAlert, Send, Building, MessageCircle
} from 'lucide-react';
import ItemThumbnail from './ItemThumbnail';
import { COLLEGES } from '../data/colleges';
import { getCollegeMessages } from '../utils/storageMigration';

export default function ChatTab({
  activeChatHub,
  setActiveChatHub,
  attachedItem,
  setAttachedItem,
  messages,
  chatInput,
  setChatInput,
  isTyping,
  onSendMessage
}) {
  const chatEndRef = useRef(null);
  const selectedCollege = COLLEGES.includes(activeChatHub) ? activeChatHub : "";
  const currentMessages = getCollegeMessages(messages, selectedCollege);

  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping, selectedCollege]);

  const quickQuestions = [
    "지금 방문해도 수령 가능한가요?",
    "본인 확인은 어떻게 하나요?",
    "보관 기간 연장 문의",
    "대리 수령도 가능한가요?"
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
      {/* Left Column (PC): 문의할 단과대학 선택 */}
      <div className="md:col-span-4 lg:col-span-4 space-y-4">
        <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-sm space-y-3">
          <label htmlFor="chat-college-select" className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
            <Building className="w-4 h-4 text-[#006838]" />
            문의할 단과대학
          </label>

          <div className="bg-slate-50 px-3 py-2.5 rounded-2xl border border-slate-200">
            <select
              id="chat-college-select"
              value={selectedCollege}
              onChange={(e) => setActiveChatHub(e.target.value)}
              className="w-full text-xs sm:text-sm font-semibold text-slate-800 bg-transparent focus:outline-none cursor-pointer"
            >
              <option value="">단과대학을 선택해 주세요</option>
              {COLLEGES.map((college) => (
                <option key={college} value={college}>{college}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Right Column: 실시간 1:1 대화창 */}
      <div className="md:col-span-8 lg:col-span-8 bg-white rounded-3xl border border-slate-200 shadow-sm flex flex-col h-[620px] overflow-hidden">
        {!selectedCollege ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center space-y-3 bg-slate-50/60">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-[#006838] flex items-center justify-center">
              <MessageCircle className="w-6 h-6" />
            </div>
            <p className="text-base font-bold text-slate-800">
              문의할 단과대학을 선택해 주세요
            </p>
          </div>
        ) : (
          <>
            {/* Chat Window Top Header */}
            <div className="bg-slate-50 px-5 py-3.5 border-b border-slate-200 flex items-center justify-between">
              <div className="flex items-center space-x-2.5">
                <div className="w-9 h-9 rounded-full bg-[#006838] text-white flex items-center justify-center font-bold text-xs">
                  {selectedCollege.slice(0, 2)}
                </div>
                <h3 className="font-bold text-sm sm:text-base text-slate-900">
                  {selectedCollege} 분실물 담당자
                </h3>
              </div>
            </div>

            {/* Attached Item Notice Bar */}
            {attachedItem && attachedItem.storageHub === selectedCollege && (
              <div className="bg-emerald-50 border-b border-emerald-200 px-4 py-2.5 flex items-center justify-between">
                <div className="flex items-center space-x-3 min-w-0">
                  <div className="w-10 h-10 rounded-lg overflow-hidden shrink-0 border border-emerald-300">
                    <ItemThumbnail item={attachedItem} />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[11px] font-bold text-[#006838] block">문의 첨부된 분실물</span>
                    <span className="text-xs font-bold text-slate-800 truncate block">{attachedItem.title}</span>
                  </div>
                </div>
                <button
                  onClick={() => setAttachedItem(null)}
                  className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-emerald-100"
                  title="첨부 해제"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}

            {/* Message Scroll Container */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-3.5 bg-slate-50/50">
              {/* Security & Privacy Policy Banner */}
              <div className="bg-amber-50 border border-amber-200 rounded-2xl p-3 text-xs text-amber-900 leading-relaxed">
                <div className="flex items-center space-x-1.5 font-bold text-amber-950 mb-1">
                  <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0" />
                  <span>개인정보 보호 안내</span>
                </div>
                채팅창에서는 개인정보보호를 위해 주민번호나 계좌번호를 요구하지 않습니다. 물품의 상세 고유 특징 대조 후 {selectedCollege}에서 학생증 확인으로 즉시 인도됩니다.
              </div>

              {/* Messages */}
              {currentMessages.map((msg) => {
                if (msg.sender === "system") return null;
                const isUser = msg.sender === "user";

                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                  >
                    <div className="flex items-end space-x-2 max-w-[85%]">
                      {!isUser && (
                        <div className="w-8 h-8 rounded-full bg-[#006838] text-white flex items-center justify-center font-bold text-[11px] shrink-0 mb-1">
                          담당
                        </div>
                      )}

                      <div
                        className={`rounded-2xl px-4 py-3 text-xs sm:text-sm leading-relaxed ${
                          isUser
                            ? 'bg-[#006838] text-white'
                            : 'bg-white text-slate-800 border border-slate-200'
                        }`}
                      >
                        {msg.attachedItem && (
                          <div className="mb-2 p-2 bg-emerald-900/30 rounded-xl border border-white/20 flex items-center space-x-2.5">
                            <div className="w-9 h-9 rounded-lg overflow-hidden shrink-0">
                              <ItemThumbnail item={msg.attachedItem} />
                            </div>
                            <div className="text-xs leading-tight">
                              <div className="font-bold text-emerald-100">{msg.attachedItem.title}</div>
                              <div className="text-[11px] text-emerald-200 opacity-90">관리번호: {msg.attachedItem.id}</div>
                            </div>
                          </div>
                        )}
                        <p className="whitespace-pre-line">{msg.text}</p>
                      </div>
                    </div>

                    <span className="text-[11px] text-slate-400 mt-1 px-1">
                      {msg.time}
                    </span>
                  </div>
                );
              })}

              {/* Typing Indicator */}
              {isTyping && (
                <div className="flex items-center space-x-2 text-slate-400 text-xs pl-10">
                  <div className="w-2 h-2 rounded-full bg-[#006838] animate-bounce"></div>
                  <div className="w-2 h-2 rounded-full bg-[#006838] animate-bounce [animation-delay:0.2s]"></div>
                  <div className="w-2 h-2 rounded-full bg-[#006838] animate-bounce [animation-delay:0.4s]"></div>
                  <span className="text-xs font-semibold text-slate-500 ml-1">
                    {selectedCollege} 담당자가 답변을 작성 중입니다...
                  </span>
                </div>
              )}

              <div ref={chatEndRef} />
            </div>

            {/* Quick Question Chips */}
            <div className="bg-white border-t border-slate-200 px-4 py-2.5">
              <div className="flex space-x-1.5 overflow-x-auto no-scrollbar pb-0.5">
                {quickQuestions.map((q) => (
                  <button
                    key={q}
                    onClick={() => onSendMessage(q)}
                    className="px-3 py-1.5 rounded-full bg-slate-100 hover:bg-emerald-50 hover:text-[#006838] text-slate-700 text-xs font-medium whitespace-nowrap border border-slate-200 transition"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>

            {/* Message Input Form */}
            <div className="bg-white p-3 sm:p-4 border-t border-slate-100 flex items-center space-x-2">
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && onSendMessage()}
                placeholder="담당자에게 문의사항을 남겨주세요 (예: 습득물 번호, 특징 등)..."
                className="flex-1 bg-slate-100 border-none rounded-2xl px-4 py-3 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#006838]"
              />
              <button
                onClick={() => onSendMessage()}
                disabled={!chatInput.trim()}
                className={`px-4 py-3 rounded-2xl flex items-center justify-center transition font-bold text-xs space-x-1.5 ${
                  chatInput.trim()
                    ? 'bg-[#006838] text-white hover:bg-[#00874a] active:scale-95'
                    : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                }`}
              >
                <Send className="w-4 h-4" />
                <span className="hidden sm:inline">전송</span>
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
