import { useState, useRef } from "react";
import useToggle from "../hooks/useToggle.js";
import useDebounce from "../hooks/useDebounce.js";
import useOutsideClick from "../hooks/useOutsideClick.js";
import styles from "../search-station.module.css";

export default function SearchDropdown({ label }) {
  const stations = ["서울", "서울숲", "서대전", "부산", "부산진"]; // 역 목록
  const [text, setText] = useState(""); // 검색어
  const { isOpen, toggle, open, close } = useToggle(false); // 토글 커스텀 훅
  const keyword = useDebounce(text, 300); // 검색어 입력이 끝난 후 0.3초가 지나면 적용
  // 드롭다운 바깥 클릭 처리
  const box = useRef(null);
  useOutsideClick(box, close);

  // 역 목록중 검색어를 포함한 역
  const matches = stations.filter((name) => name.includes(keyword.trim()));

  // 검색창 입력시 실행
  function change(event) {
    setText(event.target.value);
    open();
  }

  // 역 선택시 해당 역을 text로 지정
  function select(name) {
    setText(name);
    close();
  }

  return (
    <section ref={box} className={styles.dropdown}>
      <div className={styles.searchRow}>
        <label className={styles.label}>
          {label}
          <input
            className={styles.input}
            value={text}
            placeholder="역 이름"
            onChange={change}
            onClick={open}
            onKeyDown={(event) => (event.key === "Escape" ? close() : "")}
          />
        </label>
        <button className={styles.toggleBtn} onClick={toggle}>
          {isOpen ? "닫기" : "열기"}
        </button>
      </div>
      <p className={styles.status} aria-live="polite">
        {text !== keyword ? "입력 대기 중" : "검색어 - " + (keyword || "전체")}
      </p>
      {isOpen && (
        <div className={styles.results}>
          {matches.length === 0 && (
            <p className={styles.empty}>일치하는 역이 없습니다.</p>
          )}
          {matches.map((name) => (
            <button
              key={name}
              className={styles.optionBtn}
              onClick={() => select(name)}
            >
              {name}
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
