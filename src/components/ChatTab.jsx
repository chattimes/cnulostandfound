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
        <div className="bg-white rounded-xl p-5 border border-slate-200 space-y-3">
          <label htmlFor="chat-college-select" className="text-body-sm lg:text-body-lg font-bold text-slate-900 flex items-center gap-1.5">
            <Building className="w-4 h-4 text-slate-500" />
            문의할 단과대학
          </label>

          <div className="bg-slate-50 px-3.5 py-2.5 rounded-lg border border-slate-200">
            <select
              id="chat-college-select"
              value={selectedCollege}
              onChange={(e) => setActiveChatHub(e.target.value)}
              className="w-full text-body-sm lg:text-body-lg font-semibold text-slate-800 bg-transparent focus:outline-none cursor-pointer"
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
      <div className="md:col-span-8 lg:col-span-8 bg-white rounded-xl border border-slate-200 flex flex-col h-[620px] overflow-hidden">
        {!selectedCollege ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center space-y-3 bg-slate-50">
            <div className="w-12 h-12 rounded-xl bg-slate-100 text-slate-500 flex items-center justify-center border border-slate-200">
              <MessageCircle className="w-6 h-6" />
            </div>
            <p className="text-body-lg lg:text-card-title font-bold text-slate-800">
              문의할 단과대학을 선택해 주세요
            </p>
          </div>
        ) : (
          <>
            {/* Chat Window Top Header */}
            <div className="bg-slate-50 px-5 py-3.5 border-b border-slate-200 flex items-center justify-between">
              <div className="flex items-center space-x-2.5">
                <div className="w-9 h-9 rounded-full bg-slate-800 text-white flex items-center justify-center font-bold text-caption">
                  {selectedCollege.slice(0, 2)}
                </div>
                <h3 className="font-bold text-body-lg lg:text-card-title text-slate-900">
                  {selectedCollege} 분실물 담당자
                </h3>
              </div>
            </div>

            {/* Attached Item Notice Bar */}
            {attachedItem && attachedItem.storageHub === selectedCollege && (
              <div className="bg-slate-100 border-b border-slate-200 px-4 py-2.5 flex items-center justify-between">
                <div className="flex items-center space-x-3 min-w-0">
                  <div className="w-10 h-10 rounded-lg overflow-hidden shrink-0 border border-slate-300">
                    <ItemThumbnail item={attachedItem} compact />
                  </div>
                  <div className="min-w-0">
                    <span className="text-caption font-bold text-slate-600 block">문의 첨부된 분실물</span>
                    <span className="text-body-sm lg:text-body-lg font-bold text-slate-900 truncate block">{attachedItem.title}</span>
                  </div>
                </div>
                <button
                  onClick={() => setAttachedItem(null)}
                  className="min-w-[44px] min-h-[44px] flex items-center justify-center shrink-0 text-slate-500 hover:text-slate-700 rounded-lg hover:bg-slate-200"
                  title="첨부 해제"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}

            {/* Message Scroll Container */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-3.5 bg-slate-50">
              {/* Security & Privacy Policy Banner */}
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-3.5 text-body-sm lg:text-body-lg text-amber-950 leading-relaxed">
                <div className="flex items-center space-x-1.5 font-bold mb-1">
                  <ShieldAlert className="w-4 h-4 text-amber-700 shrink-0" />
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
                        <div className="w-8 h-8 rounded-full bg-slate-800 text-white flex items-center justify-center font-bold text-caption shrink-0 mb-1">
                          담당
                        </div>
                      )}

                      <div
                        className={`rounded-xl px-4 py-3 text-body-sm lg:text-body-lg leading-relaxed ${
                          isUser
                            ? 'bg-[#006838] text-white'
                            : 'bg-white text-slate-800 border border-slate-200'
                        }`}
                      >
                        {msg.attachedItem && (
                          <div className="mb-2 p-2 bg-black/20 rounded-lg border border-white/20 flex items-center space-x-2.5">
                            <div className="w-9 h-9 rounded-lg overflow-hidden shrink-0">
                              <ItemThumbnail item={msg.attachedItem} compact />
                            </div>
                            <div className="text-caption leading-tight">
                              <div className="font-bold text-white">{msg.attachedItem.title}</div>
                              <div className="text-white/80">관리번호: {msg.attachedItem.id}</div>
                            </div>
                          </div>
                        )}
                        <p className="whitespace-pre-line">{msg.text}</p>
                      </div>
                    </div>

                    <span className="text-caption text-slate-500 mt-1 px-1">
                      {msg.time}
                    </span>
                  </div>
                );
              })}

              {/* Typing Indicator */}
              {isTyping && (
                <div className="flex items-center space-x-2 text-slate-500 text-body-sm lg:text-body-lg pl-10">
                  <div className="w-2 h-2 rounded-full bg-slate-500 animate-bounce"></div>
                  <div className="w-2 h-2 rounded-full bg-slate-500 animate-bounce [animation-delay:0.2s]"></div>
                  <div className="w-2 h-2 rounded-full bg-slate-500 animate-bounce [animation-delay:0.4s]"></div>
                  <span className="text-body-sm lg:text-body-lg font-medium text-slate-600 ml-1">
                    {selectedCollege} 담당자가 답변을 작성 중입니다...
                  </span>
                </div>
              )}

              <div ref={chatEndRef} />
            </div>

            {/* Quick Question Chips */}
            <div className="bg-white border-t border-slate-200 px-4 py-2.5">
              <div className="flex space-x-2 overflow-x-auto no-scrollbar pb-0.5">
                {quickQuestions.map((q) => (
                  <button
                    key={q}
                    onClick={() => onSendMessage(q)}
                    className="px-4 py-2.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-800 text-body-sm lg:text-body-lg font-medium whitespace-nowrap border border-slate-200 transition"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>

            {/* Message Input Form */}
            <div className="bg-white p-3 sm:p-4 border-t border-slate-200 flex items-center space-x-2">
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && onSendMessage()}
                placeholder="담당자에게 문의사항을 남겨주세요 (예: 습득물 번호, 특징 등)..."
                className="flex-1 bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 text-body-sm lg:text-body-lg focus:outline-none focus:ring-2 focus:ring-[#006838]"
              />
              <button
                onClick={() => onSendMessage()}
                disabled={!chatInput.trim()}
                className={`px-4 py-2.5 rounded-lg flex items-center justify-center transition font-bold text-body-sm lg:text-body-lg space-x-1.5 ${
                  chatInput.trim()
                    ? 'bg-[#006838] text-white hover:bg-[#004d2a]'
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
