import React, { useState } from 'react';
import {
  Building2, CheckCircle, AlertTriangle, ShieldCheck,
  PlusCircle, PackageCheck, Trash2, Send, CheckCircle2, RotateCcw,
  MessageSquare, MapPin
} from 'lucide-react';
import { CATEGORIES } from '../data/mockData';
import ItemThumbnail from './ItemThumbnail';
import { getCollegeMessages } from '../utils/storageMigration';
import { formatDaysRemainingLabel, formatLocalDate } from '../utils/dateUtils';

export default function AdminDashboard({
  adminCollege,
  items,
  onAddItem,
  onUpdateStatus,
  messages,
  onAdminSendMessage,
  onResetData,
  showToast
}) {
  // Form state
  const [newTitle, setNewTitle] = useState("");
  const [newCategory, setNewCategory] = useState("지갑/카드");
  const [newPlace, setNewPlace] = useState("");
  const [newDesc, setNewDesc] = useState("");
  const [newIsBlurred, setNewIsBlurred] = useState(true);

  // Admin reply input
  const [adminInput, setAdminInput] = useState("");

  // Filter for inventory
  const [statusFilter, setStatusFilter] = useState("all");

  // Scope items strictly to the logged-in adminCollege
  const collegeItems = items.filter(it => it.storageHub === adminCollege);
  const activeItems = collegeItems.filter(it => it.status !== "반환완료" && it.status !== "폐기됨");
  const returnedCount = collegeItems.filter(it => it.status === "반환완료").length;
  const urgentCount = activeItems.filter(it => it.daysRemaining <= 5).length;
  const privacyMaskedCount = collegeItems.filter(it => it.isBlurred).length;

  const adminChatMessages = getCollegeMessages(messages, adminCollege);

  const handleRegisterItem = (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const resolvedPlace = newPlace.trim() || adminCollege;
    const now = new Date();
    const dateStr = formatLocalDate(now);

    const newItem = {
      id: `CNU-${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}-${Math.floor(10 + Math.random() * 90)}`,
      title: newTitle.trim(),
      category: newCategory,
      place: resolvedPlace,
      storageHub: adminCollege,
      foundDate: dateStr,
      daysRemaining: 14,
      isBlurred: newIsBlurred,
      status: "보관중",
      description: newDesc.trim() || `${newTitle.trim()}이(가) ${resolvedPlace}에서 습득되어 등록되었습니다.`,
      caution: newIsBlurred
        ? "개인정보 보호를 위해 가림 처리되었습니다. 본인 확인 후 안전하게 전달됩니다."
        : "물품의 고유 특징 대조 후 본인 확인을 거쳐 전달됩니다."
    };

    onAddItem(newItem);
    showToast(`[${newItem.title}] 물품이 등록되었습니다.`);

    setNewTitle("");
    setNewPlace("");
    setNewDesc("");
  };

  const handleSendAdminReply = (e) => {
    e.preventDefault();
    if (!adminInput.trim()) return;
    onAdminSendMessage(adminCollege, adminInput.trim());
    setAdminInput("");
    showToast(`${adminCollege} 담당자 답변이 전송되었습니다.`);
  };

  const filteredItems = collegeItems.filter(it => {
    if (statusFilter === "all") return true;
    if (statusFilter === "보관중") return it.status === "보관중" || !it.status;
    return it.status === statusFilter;
  });

  return (
    <div className="space-y-6 pb-12">
      {/* Admin Mode Summary Header */}
      <div className="bg-white rounded-xl p-6 border border-slate-200">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h1 className="text-2xl lg:text-section-title font-bold text-slate-900 tracking-tight">
            {adminCollege} 분실물 관리
          </h1>
          <button
            type="button"
            onClick={onResetData}
            className="px-4 py-2.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-body-sm lg:text-body-lg font-bold transition flex items-center space-x-1.5 self-start sm:self-auto border border-slate-200"
          >
            <RotateCcw className="w-4 h-4" />
            <span>시연 데이터 초기화</span>
          </button>
        </div>

        {/* 4 Key Metric Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-5">
          {/* Card 1: 보관 중 */}
          <div className="bg-slate-50 rounded-xl p-4 border border-slate-200">
            <div className="flex flex-wrap items-center justify-between gap-1 text-slate-600 mb-1.5">
              <span className="text-body-sm lg:text-body-lg font-semibold flex items-center gap-1.5">
                <Building2 className="w-4 h-4 text-slate-500" />
                보관 중
              </span>
            </div>
            <div className="text-2xl lg:text-section-title font-bold text-slate-900">
              {activeItems.length}<span className="text-body-sm lg:text-body-lg font-normal text-slate-500 ml-1">건</span>
            </div>
          </div>

          {/* Card 2: 수령 완료 */}
          <div className="bg-slate-50 rounded-xl p-4 border border-slate-200">
            <div className="flex flex-wrap items-center justify-between gap-1 text-slate-600 mb-1.5">
              <span className="text-body-sm lg:text-body-lg font-semibold flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-slate-500" />
                수령 완료
              </span>
            </div>
            <div className="text-2xl lg:text-section-title font-bold text-slate-900">
              {returnedCount}<span className="text-body-sm lg:text-body-lg font-normal text-slate-500 ml-1">건</span>
            </div>
          </div>

          {/* Card 3: 14일 보관 만료 임박 */}
          <div className="bg-slate-50 rounded-xl p-4 border border-slate-200">
            <div className="flex flex-wrap items-center justify-between gap-1 text-slate-600 mb-1.5">
              <span className="text-body-sm lg:text-body-lg font-semibold flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4 text-rose-600" />
                보관 만료 임박
              </span>
              <span className="text-caption bg-rose-100 text-rose-700 px-2 py-0.5 rounded font-bold">
                D-5 이하
              </span>
            </div>
            <div className="text-2xl lg:text-section-title font-bold text-rose-600">
              {urgentCount}<span className="text-body-sm lg:text-body-lg font-normal text-slate-500 ml-1">건</span>
            </div>
          </div>

          {/* Card 4: 개인정보 보호 처리 */}
          <div className="bg-slate-50 rounded-xl p-4 border border-slate-200">
            <div className="flex flex-wrap items-center justify-between gap-1 text-slate-600 mb-1.5">
              <span className="text-body-sm lg:text-body-lg font-semibold flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-slate-500" />
                개인정보 보호 처리
              </span>
            </div>
            <div className="text-2xl lg:text-section-title font-bold text-slate-900">
              {privacyMaskedCount}<span className="text-body-sm lg:text-body-lg font-normal text-slate-500 ml-1">건</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main 2-Column Operations Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: 신규 습득물 등록 + 채팅 응대 (5 Cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-xl p-6 border border-slate-200">
            <div className="flex items-center space-x-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg bg-slate-100 text-slate-700 border border-slate-200 flex items-center justify-center">
                <PlusCircle className="w-5 h-5" />
              </div>
              <h2 className="text-card-title lg:text-section-title font-bold text-slate-900">신규 습득물 등록</h2>
            </div>

            <form onSubmit={handleRegisterItem} className="space-y-4">
              <div>
                <label className="block text-body-sm lg:text-body-lg font-bold text-slate-700 mb-1.5">물품명 *</label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="예: 갈색 가죽 장지갑, 무선 마우스 등"
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5 text-body-sm lg:text-body-lg focus:ring-2 focus:ring-[#006838] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-body-sm lg:text-body-lg font-bold text-slate-700 mb-1.5">카테고리</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2.5 text-body-sm lg:text-body-lg font-medium focus:ring-2 focus:ring-[#006838] focus:outline-none"
                  >
                    {CATEGORIES.filter(c => c !== "전체").map(c => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-body-sm lg:text-body-lg font-bold text-slate-700 mb-1.5">습득 장소</label>
                  <input
                    type="text"
                    value={newPlace}
                    onChange={(e) => setNewPlace(e.target.value)}
                    placeholder="예: 1층 로비"
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2.5 text-body-sm lg:text-body-lg focus:ring-2 focus:ring-[#006838] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-body-sm lg:text-body-lg font-bold text-slate-700 mb-1.5">세부 특징 및 식별 정보</label>
                <textarea
                  rows={2}
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  placeholder="스크래치 위치, 내부 소지품 특징 등..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3 text-body-sm lg:text-body-lg focus:ring-2 focus:ring-[#006838] focus:outline-none"
                />
              </div>

              {/* Privacy Masking Checkbox */}
              <div className="bg-amber-50 border border-amber-200 rounded-lg p-3.5 flex items-start space-x-2.5">
                <input
                  type="checkbox"
                  id="privacyBlur"
                  checked={newIsBlurred}
                  onChange={(e) => setNewIsBlurred(e.target.checked)}
                  className="mt-1 w-4 h-4 text-[#006838] rounded focus:ring-[#006838]"
                />
                <label htmlFor="privacyBlur" className="text-body-sm lg:text-body-lg text-amber-950 font-medium cursor-pointer">
                  <strong className="font-bold flex items-center gap-1 text-amber-900">
                    <ShieldCheck className="w-4 h-4 text-amber-700" />
                    개인정보 포함 물품 자동 블러 처리
                  </strong>
                  카드번호, 학생증 사진, 개인 서명 등을 가림 처리하여 표시합니다.
                </label>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-[#006838] hover:bg-[#004d2a] text-white rounded-lg text-body-sm lg:text-body-lg font-bold transition flex items-center justify-center space-x-2"
              >
                <PlusCircle className="w-4 h-4" />
                <span>습득물 등록하기</span>
              </button>
            </form>
          </div>

          {/* Student Chat Reply Box scoped to adminCollege */}
          <div className="bg-white rounded-xl p-6 border border-slate-200">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 rounded-lg bg-slate-100 text-slate-700 border border-slate-200 flex items-center justify-center">
                  <MessageSquare className="w-4 h-4" />
                </div>
                <h3 className="text-body-lg lg:text-card-title font-bold text-slate-900">
                  {adminCollege} 학생 문의 응대
                </h3>
              </div>
            </div>

            <div className="h-52 overflow-y-auto bg-slate-50 rounded-lg p-3 space-y-2.5 border border-slate-200 text-body-sm lg:text-body-lg">
              {adminChatMessages.filter(m => m.sender !== 'system').map(m => (
                <div key={m.id} className={`flex flex-col ${m.sender === 'user' ? 'items-start' : 'items-end'}`}>
                  <div className={`px-3 py-2 rounded-xl max-w-[85%] text-body-sm lg:text-body-lg leading-relaxed ${m.sender === 'user' ? 'bg-white border border-slate-200 text-slate-800' : 'bg-[#006838] text-white'
                    }`}>
                    <span className="text-caption opacity-75 block mb-0.5 font-bold">
                      {m.sender === 'user' ? '학생 문의' : `${adminCollege} 담당자`}
                    </span>
                    <span className="whitespace-pre-line">{m.text}</span>
                  </div>
                  <span className="text-caption text-slate-500 mt-0.5 px-1">{m.time}</span>
                </div>
              ))}
            </div>

            <form onSubmit={handleSendAdminReply} className="mt-3 flex items-center space-x-2">
              <input
                type="text"
                value={adminInput}
                onChange={(e) => setAdminInput(e.target.value)}
                placeholder={`${adminCollege} 담당자로 답장 작성...`}
                className="flex-1 min-w-0 bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5 text-body-sm lg:text-body-lg focus:ring-2 focus:ring-[#006838] focus:outline-none"
              />
              <button
                type="submit"
                disabled={!adminInput.trim()}
                className="shrink-0 whitespace-nowrap px-4 py-2.5 bg-[#006838] text-white rounded-lg text-body-sm lg:text-body-lg font-bold hover:bg-[#004d2a] disabled:opacity-50 transition flex items-center gap-1.5"
              >
                <Send className="w-4 h-4" />
                <span>답장</span>
              </button>
            </form>
          </div>
        </div>

        {/* Right Column: 재고 & 폐기 관리 리스트 (7 Cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-white rounded-xl p-6 border border-slate-200">
            <div className="flex flex-col xl:flex-row xl:items-center justify-between pb-4 border-b border-slate-200 gap-3">
              <h2 className="text-card-title lg:text-section-title font-bold text-slate-900 flex items-center gap-2">
                <PackageCheck className="w-5 h-5 text-slate-600" />
                보관 물품 관리
              </h2>

              {/* Status Filters */}
              <div className="flex space-x-1 bg-slate-100 p-1 rounded-lg self-start xl:self-auto">
                {[
                  { key: 'all', label: '전체' },
                  { key: '보관중', label: '보관중' },
                  { key: '반환완료', label: '반환완료' },
                  { key: '폐기됨', label: '폐기됨' },
                ].map(tab => (
                  <button
                    key={tab.key}
                    onClick={() => setStatusFilter(tab.key)}
                    className={`px-2.5 sm:px-3 py-2.5 text-body-sm lg:text-body-lg font-semibold rounded-md transition whitespace-nowrap ${statusFilter === tab.key
                        ? 'bg-[#006838] text-white'
                        : 'text-slate-600 hover:text-slate-900'
                      }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Inventory Item Cards */}
            <div className="space-y-3 mt-4 max-h-[680px] overflow-y-auto pr-1">
              {filteredItems.length === 0 ? (
                <div className="text-center py-12 text-slate-500 text-body-sm lg:text-body-lg">
                  선택한 상태 조건의 습득물이 없습니다.
                </div>
              ) : (
                filteredItems.map(item => {
                  const isReturned = item.status === "반환완료";
                  const isDisposed = item.status === "폐기됨";

                  return (
                    <div
                      key={item.id}
                      className={`p-4 rounded-xl border transition flex flex-col xl:flex-row items-start xl:items-center justify-between gap-3 ${isReturned ? 'bg-slate-50 border-slate-200 opacity-80' :
                          isDisposed ? 'bg-rose-50/40 border-rose-200 opacity-70' :
                            'bg-white border-slate-200 hover:border-slate-300'
                        }`}
                    >
                      <div className="flex items-center space-x-3.5 min-w-0">
                        <div className="w-16 h-16 rounded-lg shrink-0 overflow-hidden bg-slate-100 border border-slate-200">
                          <ItemThumbnail item={item} compact />
                        </div>

                        <div className="min-w-0">
                          <div className="flex items-center space-x-1.5 mb-1 flex-wrap gap-y-1">
                            <span className="text-caption font-bold text-slate-600 bg-slate-100 px-2 py-0.5 rounded">
                              {item.id}
                            </span>
                            <span className={`text-caption font-bold px-2 py-0.5 rounded-full ${isReturned ? 'bg-slate-800 text-white' :
                                isDisposed ? 'bg-rose-600 text-white' :
                                  item.daysRemaining <= 5 ? 'bg-rose-100 text-rose-700' :
                                    'bg-slate-100 text-slate-800'
                              }`}>
                              {isReturned ? '수령 완료(반환)' : isDisposed ? '폐기 처리됨' : formatDaysRemainingLabel(item.daysRemaining)}
                            </span>
                            <span className="text-caption font-medium text-slate-500">
                              {item.category}
                            </span>
                          </div>

                          <h4 className="text-body-lg font-bold text-slate-900 truncate max-w-[300px]">
                            {item.title}
                          </h4>

                          <div className="flex flex-wrap items-center gap-x-2 text-body-sm lg:text-body-lg text-slate-600 mt-1">
                            <span className="flex items-center gap-1">
                              <MapPin className="w-3.5 h-3.5 text-slate-400" />
                              {item.place}
                            </span>
                            <span>·</span>
                            <span className="text-slate-800 font-semibold">{item.storageHub}</span>
                          </div>
                        </div>
                      </div>

                      {/* Action Status Change Buttons */}
                      <div className="flex items-center space-x-2 shrink-0 w-full xl:w-auto justify-end pt-2 xl:pt-0 border-t xl:border-t-0 border-slate-100">
                        {!isReturned && (
                          <button
                            onClick={() => {
                              onUpdateStatus(item.id, "반환완료");
                              showToast(`[${item.title}] 수령 완료 처리되었습니다.`);
                            }}
                            className="px-3.5 py-2.5 bg-[#006838] hover:bg-[#004d2a] text-white rounded-lg text-body-sm lg:text-body-lg font-bold transition flex items-center space-x-1 whitespace-nowrap"
                          >
                            <CheckCircle2 className="w-4 h-4" />
                            <span>수령 완료</span>
                          </button>
                        )}

                        {!isDisposed && (
                          <button
                            onClick={() => {
                              onUpdateStatus(item.id, "폐기됨");
                              showToast(`[${item.title}] 폐기 처리되었습니다.`);
                            }}
                            className="px-3.5 py-2.5 whitespace-nowrap bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 rounded-lg text-body-sm lg:text-body-lg font-bold transition flex items-center space-x-1"
                          >
                            <Trash2 className="w-4 h-4" />
                            <span>폐기 처리</span>
                          </button>
                        )}

                        {(isReturned || isDisposed) && (
                          <button
                            onClick={() => {
                              onUpdateStatus(item.id, "보관중");
                              showToast(`[${item.title}] 보관 중 상태로 복원되었습니다.`);
                            }}
                            className="px-3 py-2.5 whitespace-nowrap text-[#006838] hover:underline text-body-sm lg:text-body-lg font-medium"
                          >
                            보관중 복원
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
