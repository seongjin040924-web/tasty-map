// src/types/place.ts

export interface Place {
  id?: string;
  name: string;

  // 카테고리
  mainCategory: string;      // 예: "일식"
  subCategories: string[];   // 예: ["스시", "오마카세"]

  // 태그들
  situationTags: string[];   // 예: ["데이트", "기념일"]
  moodTags: string[];        // 예: ["감성", "조용한"]
  priceTags: string[];       // 예: ["가성비"]
  featureTags: string[];     // 예: ["뷰 맛집"]

  // 기타 정보
  addressText?: string;      // "연남동 ○○골목 근처"
  note?: string;             // 자유 메모

  // Firestore 연결 시 사용할 예정
  createdAt?: unknown;
  creatorId?: string;
}
