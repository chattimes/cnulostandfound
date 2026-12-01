import { COLLEGES } from "../data/colleges";
import { SAMPLE_DAYS_BY_ID, getInitialLostItems } from "../data/mockData";
import {
  computeDaysRemaining,
  getDateDaysAgo,
  STORAGE_PERIOD_DAYS
} from "./dateUtils";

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

  // 예전 버전(학생회관 보관)에서 저장된 데이터인지 확인한다.
  const isLegacyData = rawItems.some((item) => item && !COLLEGES.includes(item.storageHub));

  const migrated = rawItems.map((item) => {
    const resolvedCollege = resolveCollegeFromLegacyItem(item);

    // Built-in sample items always keep their intended remaining days & matching foundDate relative to today
    if (Object.prototype.hasOwnProperty.call(SAMPLE_DAYS_BY_ID, item.id)) {
      const sampleDays = SAMPLE_DAYS_BY_ID[item.id];
      return {
        ...item,
        storageHub: resolvedCollege,
        daysRemaining: sampleDays,
        foundDate: getDateDaysAgo(STORAGE_PERIOD_DAYS - sampleDays)
      };
    }

    // Custom / admin-registered / legacy stored items: compute daysRemaining from foundDate if valid
    const computedDays = computeDaysRemaining(item.foundDate, item.daysRemaining);
    return {
      ...item,
      storageHub: resolvedCollege,
      daysRemaining: computedDays
    };
  });

  if (!isLegacyData) return migrated;

  // 예전 데이터에는 이후 추가된 샘플(단과대별 1개)이 없으므로, 없는 것만 뒤에 덧붙인다.
  const storedIds = new Set(migrated.map((item) => item.id));
  const addedSamples = getInitialLostItems().filter(
    (sample) => !SAMPLE_SIX_COLLEGE_MAP[sample.id] && !storedIds.has(sample.id)
  );
  return [...migrated, ...addedSamples];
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
      time: getCurrentTimeString()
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
