import { getDateDaysAgo, STORAGE_PERIOD_DAYS } from "../utils/dateUtils";

const SAMPLE_ITEMS_BASE = [
  {
    id: "CNU-2024-1117-01",
    title: "검정색 가죽 카드지갑 (전남대 학생증 포함)",
    category: "지갑/카드",
    place: "인문대학 1호관 앞",
    storageHub: "인문대학",
    daysRemaining: 11,
    isBlurred: true,
    status: "보관중",
    description: "프라다 사피아노 블랙 슬림 카드지갑입니다. 내부에 전남대학교 경영학부 학생증 1매와 노란색 카카오페이 체크카드 1매가 함께 들어있습니다.",
    caution: "개인정보보호법에 의거하여 학생증 사진 및 실명, 카드 식별번호는 마스킹 블러 처리되었습니다. 본인 확인은 관리자 1:1 대화 또는 방문 시 학생증 모바일 확인으로 진행됩니다."
  },
  {
    id: "CNU-2024-1117-02",
    title: "애플 에어팟 프로 2세대 (오른쪽 유닛)",
    category: "이어폰/전자기기",
    place: "사회과학대학 203호 강의실",
    storageHub: "사회과학대학",
    daysRemaining: 8,
    isBlurred: false,
    status: "보관중",
    description: "충전 크래들 본체 없이 오른쪽(R) 이어버드 단품입니다. 이어팁 M사이즈가 장착되어 있으며 줄기 안쪽에 미세한 스크래치 있습니다.",
    caution: "기기 블루투스 연결 대조 또는 나의 찾기(Find My) 신호 확인을 통해 본인 확인 후 인계합니다."
  },
  {
    id: "CNU-2024-1117-03",
    title: "투명 장우산 (손잡이 노란 스티커)",
    category: "우산",
    place: "경영대학(경제학부) 1층 로비",
    storageHub: "경영대학",
    daysRemaining: 13,
    isBlurred: false,
    status: "보관중",
    description: "곡선형 플라스틱 손잡이에 노란색 스마일 원형 스티커가 붙어있는 65cm 투명 비닐 장우산입니다. 우산 살 휘어짐 없이 깨끗한 상태입니다.",
    caution: "우산은 분실자가 많으므로 손잡이 스티커 특징이나 개인 식별 표식을 확인합니다."
  },
  {
    id: "CNU-2024-1117-04",
    title: "샤오미 흰색 10,000mAh 보조배터리",
    category: "보조배터리/충전기",
    place: "공과대학 7호관 열람실",
    storageHub: "공과대학",
    daysRemaining: 5,
    isBlurred: false,
    status: "보관중",
    description: "샤오미 3세대 10,000mAh 화이트 배터리입니다. 뒷면에 검은색 20cm 고속 C-to-C 케이블이 감겨 있고, 하단 모서리에 약간의 긁힘 흔적이 있습니다.",
    caution: "보관 기한 만료 5일 전입니다. 14일이 지나면 폐기될 수 있으니 서둘러 수령해 주세요."
  },
  {
    id: "CNU-2024-1117-05",
    title: "카카오프렌즈 춘식이 아크릴 키링",
    category: "키링/액세서리",
    place: "도서관(백도) 1층 라운지 소파",
    storageHub: "인문대학",
    daysRemaining: 10,
    isBlurred: false,
    status: "보관중",
    description: "고구마를 품에 안고 있는 춘식이 투명 아크릴 키링입니다. 에어팟 결합용 D자형 실버 버클이 체결되어 있으며 필름은 깔끔하게 제거되어 있습니다.",
    caution: "작은 소품이므로 방문 시 키링 고리 형태나 부착되어 있던 물품 특징을 확인합니다."
  },
  {
    id: "CNU-2024-1117-06",
    title: "체크카드 (신한 S20 학생증 겸용)",
    category: "지갑/카드",
    place: "제2학생회관 앞 벤치",
    storageHub: "공과대학",
    daysRemaining: 12,
    isBlurred: true,
    status: "보관중",
    description: "파란색 디자인의 신한 S20 전남대학교 학생증 체크카드 단품입니다. IC칩 주변 생활 기스가 있으며 카드 서명란에 흑색 유성펜 서명이 있습니다.",
    caution: "개인정보보호를 위해 이름 및 카드번호 전면 블러 처리되었습니다. 전남대 포털 로그인 화면 또는 신분증 대조를 통해 즉시 인도해 드립니다."
  },
  {
    id: "CNU-2024-1117-07",
    title: "흰색 스테인리스 텀블러",
    category: "기타",
    place: "간호대학 1층 로비",
    storageHub: "간호대학",
    daysRemaining: 6,
    isBlurred: false,
    status: "보관중",
    description: "뚜껑이 검은색인 500ml 용량의 무광 흰색 스테인리스 텀블러입니다.",
    caution: "방문 시 텀블러 브랜드명이나 바닥면 특징을 확인합니다."
  },
  {
    id: "CNU-2024-1117-08",
    title: "검정색 접이식 3단 우산",
    category: "우산",
    place: "농업생명과학대학 1층 현관",
    storageHub: "농업생명과학대학",
    daysRemaining: 14,
    isBlurred: false,
    status: "보관중",
    description: "검정색 천 커버가 씌워진 자동 접이식 3단 우산입니다.",
    caution: "손잡이 끈이나 우산 브랜드 특징을 확인한 뒤 전달합니다."
  },
  {
    id: "CNU-2024-1117-09",
    title: "C타입 고속 충전기 어댑터 (흰색)",
    category: "보조배터리/충전기",
    place: "사범대학 1층 복도",
    storageHub: "사범대학",
    daysRemaining: 3,
    isBlurred: false,
    status: "보관중",
    description: "USB-C 단자 1개가 있는 흰색 25W 고속 충전기 본체입니다.",
    caution: "보관 기한이 얼마 남지 않았으니 방문 시 충전기 브랜드와 외관 상태를 확인해 주세요."
  },
  {
    id: "CNU-2024-1117-10",
    title: "연보라색 무선 마우스",
    category: "이어폰/전자기기",
    place: "생활과학대학 1층 휴게실",
    storageHub: "생활과학대학",
    daysRemaining: 9,
    isBlurred: false,
    status: "보관중",
    description: "USB 수신기가 바닥에 꽂혀 있는 얇은 연보라색 무선 마우스입니다.",
    caution: "마우스 모델명이나 바닥면 특징을 확인한 뒤 전달합니다."
  },
  {
    id: "CNU-2024-1117-11",
    title: "베이지색 자수 미니 파우치",
    category: "키링/액세서리",
    place: "수의과대학 1층 복도",
    storageHub: "수의과대학",
    daysRemaining: 7,
    isBlurred: false,
    status: "보관중",
    description: "작은 강아지 자수가 놓여 있는 손바닥 크기의 베이지색 지퍼 파우치입니다.",
    caution: "파우치 안에 들어 있는 소지품 내용을 말씀해 주시면 확인 후 전달합니다."
  },
  {
    id: "CNU-2024-1117-12",
    title: "은색 금속 테 안경 (검정 케이스)",
    category: "기타",
    place: "약학대학 1층 복도",
    storageHub: "약학대학",
    daysRemaining: 4,
    isBlurred: false,
    status: "보관중",
    description: "네모난 검정색 하드 케이스에 들어 있는 얇은 은색 금속 테 안경입니다.",
    caution: "보관 기한이 4일 남았습니다. 안경테 모양과 케이스 내부 안경닦이 색상을 확인합니다."
  },
  {
    id: "CNU-2024-1117-13",
    title: "유선 이어폰 (C타입 흰색)",
    category: "이어폰/전자기기",
    place: "예술대학 1층 로비",
    storageHub: "예술대학",
    daysRemaining: 12,
    isBlurred: false,
    status: "보관중",
    description: "단자가 USB-C 형태인 흰색 인이어 유선 이어폰입니다.",
    caution: "케이블 감김 형태나 고무 이어팁 크기를 확인한 뒤 전달합니다."
  },
  {
    id: "CNU-2024-1117-14",
    title: "갈색 가죽 반지갑",
    category: "지갑/카드",
    place: "의과대학 1층 로비",
    storageHub: "의과대학",
    daysRemaining: 8,
    isBlurred: true,
    status: "보관중",
    description: "내부에 교통카드와 영수증이 들어 있는 짙은 갈색 가죽 반지갑입니다.",
    caution: "개인정보보호를 위해 가림 처리되었습니다. 방문 시 지갑 내부 소지품과 신분증을 확인합니다."
  },
  {
    id: "CNU-2024-1117-15",
    title: "검정색 공학용 계산기",
    category: "기타",
    place: "자연과학대학 1층 로비",
    storageHub: "자연과학대학",
    daysRemaining: 11,
    isBlurred: false,
    status: "보관중",
    description: "슬라이드 덮개가 끼워진 검정색 공학용 계산기입니다.",
    caution: "계산기 기종과 뒷면 스크래치나 스티커 유무를 확인합니다."
  },
  {
    id: "CNU-2024-1117-16",
    title: "회색 노트북 C타입 멀티 허브",
    category: "보조배터리/충전기",
    place: "AI융합대학 1층 라운지",
    storageHub: "AI융합대학",
    daysRemaining: 5,
    isBlurred: false,
    status: "보관중",
    description: "HDMI와 USB 단자가 함께 있는 회색 알루미늄 재질의 멀티 허브입니다.",
    caution: "보관 기한이 5일 남았습니다. 단자 구성과 브랜드명을 확인한 뒤 전달합니다."
  }
];

export const SAMPLE_DAYS_BY_ID = Object.fromEntries(
  SAMPLE_ITEMS_BASE.map((item) => [item.id, item.daysRemaining])
);

export function getInitialLostItems() {
  return SAMPLE_ITEMS_BASE.map((item) => ({
    ...item,
    foundDate: getDateDaysAgo(STORAGE_PERIOD_DAYS - item.daysRemaining)
  }));
}

export const INITIAL_LOST_ITEMS = getInitialLostItems();

export const CATEGORIES = ["전체", "지갑/카드", "이어폰/전자기기", "우산", "보조배터리/충전기", "키링/액세서리", "기타"];
