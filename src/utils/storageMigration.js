import { COLLEGES } from "../data/colleges";

export const SAMPLE_SIX_COLLEGE_MAP = {
  "CNU-2024-1117-01": "인문대학",
  "CNU-2024-1117-02": "사회과학대학",
  "CNU-2024-1117-03": "경영대학",
  "CNU-2024-1117-04": "공과대학",
  "CNU-2024-1117-05": "인문대학",
  "CNU-2024-1117-06": "공과대학"
};

export function resolveCollegeFromLegacyItem(item) {
  if (!item) return "인문대학";

  if (SAMPLE_SIX_COLLEGE_MAP[item.id]) {
    return SAMPLE_SIX_COLLEGE_MAP[item.id];
  }

  if (COLLEGES.includes(item.storageHub)) {
    return item.storageHub;
  }

  if (item.buildingArea) {
    if (item.buildingArea === "경영대학/경제학부") return "경영대학";
    if (COLLEGES.includes(item.buildingArea)) return item.buildingArea;
  }

  if (item.storageHub === "제1학생회관") return "인문대학";
  if (item.storageHub === "제2학생회관") return "공과대학";

  return "인문대학";
}

export function migrateStoredItems(rawItems) {
  if (!Array.isArray(rawItems)) return [];
  return rawItems.map((item) => {
    const resolvedCollege = resolveCollegeFromLegacyItem(item);
    if (item.storageHub === resolvedCollege) {
      return item;
    }
    return {
      ...item,
      storageHub: resolvedCollege
    };
  });
}

export function getCurrentTimeString() {
  const now = new Date();
  const hours = now.getHours();
  const period = hours < 12 ? "오전" : "오후";
  const displayHour = hours % 12 || 12;
  const minutes = String(now.getMinutes()).padStart(2, "0");
  return `${period} ${displayHour}:${minutes}`;
}

export function createDefaultCollegeMessages(college) {
  return [
    {
      id: 1,
      sender: "admin",
      text: `안녕하세요. ${college} 분실물 담당자입니다. 찾으시는 물건이나 수령 관련 문의를 남겨 주세요.`,
      time: "오전 10:00"
    }
  ];
}

export function getCollegeMessages(messagesMap, college) {
  if (!college) return [];
  if (messagesMap && Array.isArray(messagesMap[college]) && messagesMap[college].length > 0) {
    return messagesMap[college];
  }
  return createDefaultCollegeMessages(college);
}
