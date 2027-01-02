import { useState } from "react";
import styles from "../stage-detail.module.css";

// Home 컴포넌트에서 검색어와 onSearch 함수를 props로 받아옴
export default function Search({ query, onSearch }) {
  const [word, setWord] = useState(query);

  // 검색 함수, 검색어를 Home 컴포넌트에서 준 onSearch 함수에 전달
  function search() {
    onSearch(word.trim());
  }

  return (
    <div className={styles.searchBar}>
      <label className={styles.searchLabel} htmlFor="word">
        공연 검색
      </label>
      <input
        id="word"
        className={styles.searchInput}
        value={word}
        placeholder="공연명 또는 지역"
        onChange={(e) => setWord(e.target.value)}
        // Enter시 검색 진행
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.nativeEvent.isComposing) search();
        }}
      />
      <button className={styles.searchButton} onClick={search}>
        검색
      </button>
    </div>
  );
}
