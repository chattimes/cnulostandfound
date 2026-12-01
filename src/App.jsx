import React, { useState, useEffect, useMemo, useRef } from 'react';
import Header from './components/Header';
import NoticeBanner from './components/NoticeBanner';
import SearchTab from './components/SearchTab';
import ChatTab from './components/ChatTab';
import GuideTab from './components/GuideTab';
import ItemDetailModal from './components/ItemDetailModal';
import BottomNav from './components/BottomNav';
import AdminDashboard from './components/AdminDashboard';
import AdminAuthGate from './components/AdminAuthGate';
import { getInitialLostItems } from './data/mockData';
import { COLLEGES } from './data/colleges';
import {
  migrateStoredItems,
  getCollegeMessages,
  getCurrentTimeString
} from './utils/storageMigration';
import { BellRing } from 'lucide-react';

const STORAGE_ITEMS_KEY = "cnu_lost_items";
const STORAGE_MESSAGES_KEY = "cnu_chat_messages";
const SESSION_AUTH_KEY = "cnu_admin_auth";
const SESSION_COLLEGE_KEY = "cnu_admin_college";

function checkIsAdminPath() {
  const path = window.location.pathname.replace(/\/+$/, "");
  return path === "/admin";
}

function readStoredItems() {
  try {
    const saved = localStorage.getItem(STORAGE_ITEMS_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) return migrateStoredItems(parsed);
    }
  } catch (e) {
    console.error(e);
  }
  return getInitialLostItems();
}

function readStoredMessages() {
  try {
    const saved = localStorage.getItem(STORAGE_MESSAGES_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed && typeof parsed === "object") return parsed;
    }
  } catch (e) {
    console.error(e);
  }
  return {};
}

export default function App() {
  const [isAdminRoute, setIsAdminRoute] = useState(checkIsAdminPath);
  const [adminAuth, setAdminAuth] = useState(() => sessionStorage.getItem(SESSION_AUTH_KEY) === "true");
  const [adminCollege, setAdminCollege] = useState(() => {
    const saved = sessionStorage.getItem(SESSION_COLLEGE_KEY);
    return COLLEGES.includes(saved) ? saved : "";
  });

  // Tab: 'search' | 'chat' | 'guide'
  const [activeTab, setActiveTab] = useState("search");

  const [items, setItems] = useState(readStoredItems);
  const [messages, setMessages] = useState(readStoredMessages);

  // Filter states
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedHub, setSelectedHub] = useState("전체");
  const [selectedCategory, setSelectedCategory] = useState("전체");

  // Selected item for modal
  const [selectedItem, setSelectedItem] = useState(null);

  // Global toast
  const [toastMessage, setToastMessage] = useState(null);

  // Chat states
  const [activeChatHub, setActiveChatHub] = useState("");
  const [attachedItem, setAttachedItem] = useState(null);
  const [chatInput, setChatInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  // Listen to browser navigation (popstate)
  useEffect(() => {
    const handlePopState = () => {
      setIsAdminRoute(checkIsAdminPath());
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  // Cross-tab synchronization via storage event (without overwriting newer data from other tabs)
  useEffect(() => {
    const handleStorageChange = (e) => {
      if (e.key === STORAGE_ITEMS_KEY || e.key === null) {
        if (e.newValue === null) {
          setItems(getInitialLostItems());
        } else {
          try {
            const parsed = JSON.parse(e.newValue);
            if (Array.isArray(parsed)) setItems(migrateStoredItems(parsed));
          } catch (err) {
            console.error(err);
          }
        }
      }
      if (e.key === STORAGE_MESSAGES_KEY || e.key === null) {
        if (e.newValue === null) {
          setMessages({});
        } else {
          try {
            const parsed = JSON.parse(e.newValue);
            if (parsed && typeof parsed === "object") setMessages(parsed);
          } catch (err) {
            console.error(err);
          }
        }
      }
    };

    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  // Atomic read-modify-write helpers for localStorage
  const itemsRef = useRef(items);
  const messagesRef = useRef(messages);
  useEffect(() => { itemsRef.current = items; }, [items]);
  useEffect(() => { messagesRef.current = messages; }, [messages]);

  // Storage is written outside of state updaters: updaters run twice in development (StrictMode),
  // which used to register the same item or message twice.
  const mutateItems = (updater) => {
    const latest = localStorage.getItem(STORAGE_ITEMS_KEY) ? readStoredItems() : itemsRef.current;
    const next = updater(latest);
    localStorage.setItem(STORAGE_ITEMS_KEY, JSON.stringify(next));
    itemsRef.current = next;
    setItems(next);
  };

  const appendCollegeMessages = (college, newMessagesArray) => {
    const latestMap = localStorage.getItem(STORAGE_MESSAGES_KEY) ? readStoredMessages() : messagesRef.current;
    const existing = getCollegeMessages(latestMap, college);
    const next = {
      ...latestMap,
      [college]: [...existing, ...newMessagesArray]
    };
    localStorage.setItem(STORAGE_MESSAGES_KEY, JSON.stringify(next));
    messagesRef.current = next;
    setMessages(next);
  };

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  // Admin auth handlers
  const handleAdminAuthSuccess = (college) => {
    sessionStorage.setItem(SESSION_AUTH_KEY, "true");
    sessionStorage.setItem(SESSION_COLLEGE_KEY, college);
    setAdminAuth(true);
    setAdminCollege(college);
  };

  const handleAdminLogout = () => {
    sessionStorage.removeItem(SESSION_AUTH_KEY);
    sessionStorage.removeItem(SESSION_COLLEGE_KEY);
    setAdminAuth(false);
    setAdminCollege("");
    window.history.pushState(null, "", "/");
    setIsAdminRoute(false);
    setActiveTab("search");
  };

  // Reset Demo Data (Admin only)
  const handleResetData = () => {
    if (window.confirm("시연 데이터를 초기 상태로 리셋하시겠습니까?")) {
      localStorage.removeItem(STORAGE_ITEMS_KEY);
      localStorage.removeItem(STORAGE_MESSAGES_KEY);
      setItems(getInitialLostItems());
      setMessages({});
      setAttachedItem(null);
      setSelectedItem(null);
      showToast("시연 데이터가 초기 상태로 복원되었습니다.");
    }
  };

  // Filtered items
  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const matchHub = selectedHub === "전체" || item.storageHub === selectedHub;
      const matchCategory = selectedCategory === "전체" || item.category === selectedCategory;
      const matchQuery = searchQuery.trim() === "" ||
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.place.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase());

      return matchHub && matchCategory && matchQuery;
    });
  }, [items, selectedHub, selectedCategory, searchQuery]);

  // Handle claim item from modal
  const handleClaimItem = (item) => {
    const targetHub = COLLEGES.includes(item.storageHub) ? item.storageHub : "인문대학";
    setActiveChatHub(targetHub);
    setAttachedItem(item);
    setSelectedItem(null);
    setActiveTab("chat");

    const timeStr = getCurrentTimeString();

    const claimMsg = {
      id: Date.now(),
      sender: "user",
      text: `안녕하세요, 등록된 습득물 [${item.title} / 관리번호: ${item.id}] 보고 연락드렸습니다! 제 물건인 것 같은데 어떻게 확인하면 될까요?`,
      time: timeStr,
      attachedItem: item
    };

    appendCollegeMessages(targetHub, [claimMsg]);

    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      const replyTime = getCurrentTimeString();

      let specificHint = "";
      if (item.category === "지갑/카드") {
        specificHint = "학생증에 기재된 학번 뒷자리나 카드 내 영문 이니셜, 또는 지갑 안쪽 수납물 특징을 말씀해 주시면 전산 대조해 드립니다.";
      } else if (item.category === "이어폰/전자기기") {
        specificHint = "기기 블루투스 연결 이력 캡처화면이나 '나의 찾기(Find My)' 앱 알림 사본이 있으시면 바로 확인 가능합니다.";
      } else {
        specificHint = "물품의 세부적인 특징(흠집 위치, 부착된 스티커, 브랜드 각인 등)을 간략히 말씀해 주세요.";
      }

      const botReply = {
        id: Date.now() + 1,
        sender: "admin",
        text: `안녕하세요. ${targetHub} 분실물 담당자입니다. 해당 물품([${item.title}])은 ${targetHub}에서 보관 중입니다.\n\n본인 확인을 위해:\n${specificHint}\n\n확인되면 방문하실 날짜와 시간을 이 채팅으로 알려 주세요. 학생증을 지참해 방문하시면 수령증 작성 후 전달해 드립니다.`,
        time: replyTime
      };

      appendCollegeMessages(targetHub, [botReply]);
    }, 1100);
  };

  // Handle student send message
  const handleSendMessage = (customText = null) => {
    const targetCollege = COLLEGES.includes(activeChatHub) ? activeChatHub : "";
    const textToSend = customText || chatInput.trim();
    if (!targetCollege || !textToSend) return;

    const timeStr = getCurrentTimeString();

    const userMsg = {
      id: Date.now(),
      sender: "user",
      text: textToSend,
      time: timeStr
    };

    appendCollegeMessages(targetCollege, [userMsg]);

    if (!customText) setChatInput("");

    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      const replyTime = getCurrentTimeString();

      let replyText = "";
      if (textToSend.includes("지금 방문") || textToSend.includes("수령 가능한가요") || textToSend.includes("방문") || textToSend.includes("수령 가능한")) {
        replyText = `방문하실 날짜와 시간을 이 채팅으로 알려 주시면 ${targetCollege} 담당자가 확인해 답변드립니다. 방문하실 때 학생증(모바일 학생증 가능) 또는 신분증을 꼭 지참해 주세요.`;
      } else if (textToSend.includes("본인 확인") || textToSend.includes("어떻게 하나요")) {
        replyText = `개인정보보호를 위해 채팅상에서는 주민번호를 요구하지 않습니다. 물품 외관의 미세 흠집, 잠금화면 사진, 결제 영수증 또는 학생증 이름 대조를 통해 현장에서 안전하게 1분 내로 확인해 드립니다.`;
      } else if (textToSend.includes("연장") || textToSend.includes("기간")) {
        replyText = `기본 보관 기한은 접수일로부터 14일입니다. 시험 기간이나 불가피한 사정으로 방문이 늦어지실 경우, 관리번호와 성함을 남겨주시면 최대 7일간 보관 연장 접수를 도와드립니다.`;
      } else if (textToSend.includes("대리 수령")) {
        replyText = `대리 수령의 경우 본인의 위임 동의 메시지 캡처와 대리인의 학생증이 필요합니다. 방문 전 대리인 성함을 채팅으로 미리 남겨주시면 확인 후 인도해 드립니다.`;
      } else {
        replyText = `문의해 주셔서 감사합니다. ${targetCollege} 담당자가 메시지를 확인했습니다. 확인 후 이 채팅으로 답변드리겠습니다.`;
      }

      const botReply = {
        id: Date.now() + 1,
        sender: "admin",
        text: replyText,
        time: replyTime
      };

      appendCollegeMessages(targetCollege, [botReply]);
    }, 1000);
  };

  // Handle Admin Add Item
  const handleAddItem = (newItem) => {
    mutateItems((prev) => [newItem, ...prev]);
  };

  // Handle Admin Update Item Status
  const handleUpdateStatus = (id, newStatus) => {
    mutateItems((prev) => prev.map(item => item.id === id ? { ...item, status: newStatus } : item));
  };

  // Handle Admin Send Message to Student
  const handleAdminSendMessage = (college, text) => {
    const timeStr = getCurrentTimeString();
    const adminMsg = {
      id: Date.now(),
      sender: "admin",
      text,
      time: timeStr
    };
    appendCollegeMessages(college, [adminMsg]);
  };

  const handleLogoClick = () => {
    if (isAdminRoute) {
      handleAdminLogout();
    } else {
      setActiveTab("search");
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 antialiased font-sans flex flex-col">
      {/* Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isAdminRoute={isAdminRoute}
        adminCollege={adminAuth ? adminCollege : ""}
        onAdminLogout={handleAdminLogout}
        onLogoClick={handleLogoClick}
      />

      {/* Global Toast Notification */}
      {toastMessage && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-md bg-slate-900 text-white text-body-sm lg:text-body-lg px-4 py-3 rounded-xl border border-slate-700 flex items-center space-x-2.5">
          <BellRing className="w-5 h-5 text-white shrink-0" />
          <span className="leading-snug">{toastMessage}</span>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-6 space-y-5">
        {isAdminRoute ? (
          adminAuth && adminCollege ? (
            <AdminDashboard
              adminCollege={adminCollege}
              items={items}
              onAddItem={handleAddItem}
              onUpdateStatus={handleUpdateStatus}
              messages={messages}
              onAdminSendMessage={handleAdminSendMessage}
              onResetData={handleResetData}
              showToast={showToast}
            />
          ) : (
            <AdminAuthGate
              onSuccess={handleAdminAuthSuccess}
              onCancel={handleAdminLogout}
            />
          )
        ) : (
          <>
            <NoticeBanner />

            <main className="pb-16 md:pb-6">
              {activeTab === "search" && (
                <SearchTab
                  searchQuery={searchQuery}
                  setSearchQuery={setSearchQuery}
                  selectedHub={selectedHub}
                  setSelectedHub={setSelectedHub}
                  selectedCategory={selectedCategory}
                  setSelectedCategory={setSelectedCategory}
                  filteredItems={filteredItems}
                  onSelectItem={(item) => setSelectedItem(item)}
                  onGoToGuide={() => setActiveTab("guide")}
                />
              )}

              {activeTab === "chat" && (
                <ChatTab
                  activeChatHub={activeChatHub}
                  setActiveChatHub={setActiveChatHub}
                  attachedItem={attachedItem}
                  setAttachedItem={setAttachedItem}
                  messages={messages}
                  chatInput={chatInput}
                  setChatInput={setChatInput}
                  isTyping={isTyping}
                  onSendMessage={handleSendMessage}
                />
              )}

              {activeTab === "guide" && (
                <GuideTab
                  onAlertSubmit={() => showToast("입고 알림이 등록되었습니다.")}
                />
              )}
            </main>
          </>
        )}
      </div>

      {/* Footer Demo Disclaimer */}
      <footer className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24 md:pb-8 pt-2 text-center">
        <p className="text-caption text-slate-500">
          수업 과제로 만든 시연 페이지이며, 실제 분실물 정보가 아닙니다.
        </p>
      </footer>

      {/* Item Detail Modal */}
      {!isAdminRoute && (
        <ItemDetailModal
          item={selectedItem}
          onClose={() => setSelectedItem(null)}
          onClaim={handleClaimItem}
        />
      )}

      {/* Bottom Navigation: Mobile only (Student view) */}
      {!isAdminRoute && (
        <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
      )}
    </div>
  );
}
