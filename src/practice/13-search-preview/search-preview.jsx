import { useState } from "react";
import styles from "./search-preview.module.css";

// 상품 목록
const items = ["운동화", "운동복", "에코백"];

export default function App() {
  // 입력값 상태 관리
  const [query, setQuery] = useState("");
  // 입력한 검색어 상태 관리
  const [sent, setSent] = useState("");

  // 검색어에 맞게 보여줄 항목
  const visible = items.filter((item) => item.includes(query));
  // 검색어에 따른 상품 목록 표시 메시지
  const message = query
    ? `미리보기 ${visible.length}개`
    : `전체 상품 ${items.length}개`;

  // 검색 시 실행
  function search(event) {
    event.preventDefault();
    setSent(query.trim());
  }

  return (
    <form onSubmit={search} className={styles.form}>
      <div className={styles.inputField}>
        <label htmlFor="prodName">상품명</label>
        <input
          id="prodName"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button>검색</button>
      </div>
      <div className={styles.prodList}>
        <p>{message}</p>
        <ul>
          {visible.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
      <p>마지막 검색어 {sent || "없음"}</p>
    </form>
  );
}
