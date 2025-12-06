import { useEffect, useState } from "react";
import { CATEGORIES } from "../../constants/categories";

type Place = {
  id: string;
  name: string;
  category: string;
  address: string;
  note: string;
  rating?: number;        // 평점 (선택)
  revisit?: boolean;      // 재방문의사 (선택)
};

const STORAGE_KEY = "tasty-map:places";

function AddPlacePage() {
  // 🔹 폼 상태
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [address, setAddress] = useState("");
  const [note, setNote] = useState("");
  const [rating, setRating] = useState<string>(""); // "1"~"5" 또는 ""
  const [revisit, setRevisit] = useState(false);

  // 🔹 처음 렌더 시 localStorage에서 바로 불러오기
  const [places, setPlaces] = useState<Place[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      return JSON.parse(raw) as Place[];
    } catch {
      return [];
    }
  });

  // 🔹 places가 바뀔 때마다 localStorage에 저장
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(places));
    } catch (err) {
      console.error("localStorage 저장 실패:", err);
    }
  }, [places]);

  // 🔹 새 맛집 추가
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name || !category) {
      alert("가게 이름과 카테고리는 필수입니다!");
      return;
    }

    const parsedRating =
      rating === "" ? undefined : Number(rating); // 선택사항

    const newPlace: Place = {
      id: Date.now().toString(),
      name,
      category,
      address,
      note,
      rating: parsedRating,
      revisit,
    };

    setPlaces((prev) => [newPlace, ...prev]);

    // 폼 초기화
    setName("");
    setCategory("");
    setAddress("");
    setNote("");
    setRating("");
    setRevisit(false);
  };

  // 🔹 삭제
  const handleDelete = (id: string) => {
    setPlaces((prev) => prev.filter((p) => p.id !== id));
  };

  // 🔹 필터/검색 상태
  const [filterCategory, setFilterCategory] = useState<string>("전체");
  const [search, setSearch] = useState("");

  const filteredPlaces = places.filter((p) => {
    // 카테고리 필터
    if (filterCategory !== "전체" && p.category !== filterCategory) {
      return false;
    }
    // 검색 (이름/주소/메모)
    if (search.trim() !== "") {
      const keyword = search.trim().toLowerCase();
      const target =
        `${p.name} ${p.address ?? ""} ${p.note ?? ""}`.toLowerCase();
      if (!target.includes(keyword)) return false;
    }
    return true;
  });

  return (
    <div style={{ padding: 20, maxWidth: 900, margin: "0 auto" }}>
      <h1 style={{ marginBottom: 16 }}>먹을텐데</h1>

      {/* 입력 폼 */}
      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 12,
          marginBottom: 32,
        }}
      >
        <label>
          가게 이름
          <input
            style={{ width: "100%", padding: 8, marginTop: 4 }}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="예: 연남동 무슨식당"
          />
        </label>

        <label>
          카테고리
          <select
            style={{ width: "100%", padding: 8, marginTop: 4 }}
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">카테고리 선택</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>

        <label>
          주소
          <input
            style={{ width: "100%", padding: 8, marginTop: 4 }}
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="예: 홍대입구역 근처"
          />
        </label>

        <label>
          메모
          <textarea
            style={{ width: "100%", padding: 8, marginTop: 4, minHeight: 70 }}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="특징, 가격대, 분위기 등"
          />
        </label>

        {/* 평점 */}
        <label>
          평점
          <select
            style={{ width: "100%", padding: 8, marginTop: 4 }}
            value={rating}
            onChange={(e) => setRating(e.target.value)}
          >
            <option value="">선택 안 함</option>
            <option value="1">⭐ 1</option>
            <option value="2">⭐⭐ 2</option>
            <option value="3">⭐⭐⭐ 3</option>
            <option value="4">⭐⭐⭐⭐ 4</option>
            <option value="5">⭐⭐⭐⭐⭐ 5</option>
          </select>
        </label>

        {/* 재방문의사 */}
        <label style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <input
            type="checkbox"
            checked={revisit}
            onChange={(e) => setRevisit(e.target.checked)}
          />
          재방문의사 있음
        </label>

        <button type="submit" style={{ padding: "10px 20px", marginTop: 8 }}>
          저장
        </button>
      </form>

      {/* 리스트 필터 / 검색 */}
      <section style={{ marginBottom: 16 }}>
        <h2 style={{ marginBottom: 8 }}>내 맛집 리스트</h2>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 8,
            marginBottom: 12,
          }}
        >
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            style={{ padding: 6 }}
          >
            <option value="전체">전체 카테고리</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          <input
            style={{ padding: 6, flex: "1 1 200px" }}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="가게 이름 / 메모 / 주소 검색"
          />
        </div>
      </section>

      {/* 리스트 출력 */}
      {filteredPlaces.length === 0 ? (
        <p style={{ color: "#666" }}>조건에 맞는 맛집이 없습니다.</p>
      ) : (
        <ul
          style={{
            padding: 0,
            listStyle: "none",
            display: "flex",
            flexDirection: "column",
            gap: 10,
          }}
        >
          {filteredPlaces.map((p) => (
            <li
              key={p.id}
              style={{
                border: "1px solid #ddd",
                padding: 12,
                borderRadius: 8,
                display: "flex",
                justifyContent: "space-between",
                gap: 8,
              }}
            >
              <div>
                <div style={{ fontWeight: 600 }}>
                  {p.name} <span style={{ color: "#888" }}>· {p.category}</span>
                </div>
                {p.address && (
                  <div style={{ fontSize: 13, marginTop: 2 }}>{p.address}</div>
                )}
                {p.note && (
                  <div
                    style={{
                      fontSize: 13,
                      color: "#555",
                      marginTop: 4,
                      whiteSpace: "pre-line",
                    }}
                  >
                    {p.note}
                  </div>
                )}
                {(p.rating || p.revisit !== undefined) && (
                  <div
                    style={{
                      fontSize: 12,
                      color: "#777",
                      marginTop: 6,
                      display: "flex",
                      gap: 8,
                    }}
                  >
                    {p.rating && <>⭐ {p.rating}/5</>}
                    {p.revisit !== undefined && (
                      <span>
                        재방문 의사: {p.revisit ? "있음" : "없음"}
                      </span>
                    )}
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => handleDelete(p.id)}
                style={{
                  alignSelf: "center",
                  padding: "4px 10px",
                  fontSize: 12,
                  borderRadius: 6,
                  border: "1px solid #ccc",
                  background: "#f9f9f9",
                  cursor: "pointer",
                }}
              >
                삭제
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default AddPlacePage;
