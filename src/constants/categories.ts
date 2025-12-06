export const CATEGORIES = [
  "한식",
  "중식",
  "일식",
  "양식",
  "카페",
  "디저트",
  "분식",
  "버거",
  "바(BAR)",
  "기타",
] as const;

export type CategoryType = (typeof CATEGORIES)[number];
