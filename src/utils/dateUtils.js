export const STORAGE_PERIOD_DAYS = 14;

export function formatLocalDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function getDateDaysAgo(daysAgo) {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() - daysAgo);
  return formatLocalDate(d);
}

export function parseLocalDate(dateStr) {
  if (typeof dateStr !== "string") return null;
  const match = dateStr.trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const parsed = new Date(year, month - 1, day);
  if (
    Number.isNaN(parsed.getTime()) ||
    parsed.getFullYear() !== year ||
    parsed.getMonth() !== month - 1 ||
    parsed.getDate() !== day
  ) {
    return null;
  }
  parsed.setHours(0, 0, 0, 0);
  return parsed;
}

export function computeDaysRemaining(foundDateStr, fallbackDays) {
  const parsed = parseLocalDate(foundDateStr);
  if (!parsed) {
    return typeof fallbackDays === "number" ? fallbackDays : STORAGE_PERIOD_DAYS;
  }
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const diffDays = Math.floor((today.getTime() - parsed.getTime()) / (1000 * 60 * 60 * 24));
  return STORAGE_PERIOD_DAYS - diffDays;
}

export function formatDaysRemainingLabel(daysRemaining, prefix = "") {
  if (typeof daysRemaining !== "number" || Number.isNaN(daysRemaining)) {
    return "";
  }
  if (daysRemaining < 0) {
    return "보관 기간 만료";
  }
  return prefix ? `${prefix} D-${daysRemaining}` : `D-${daysRemaining}`;
}
