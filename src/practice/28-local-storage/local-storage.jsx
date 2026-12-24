import { useState } from "react";
import styles from "./local-storage.module.css";

// 저장소 키
const STORAGE_KEY = "pixel_art";
// 전부 비웠을 때의 문자열
const EMPTY_ART = "........";

// 픽셀 보드 컴포넌트
function PixelBoard({ art, onChange }) {
  // 도트셀 문자열 토글 함수(# ↔ .)
  function toggleCell(index) {
    const chars = art.split("");
    chars[index] = chars[index] === "#" ? "." : "#";
    onChange(chars.join(""));
  }

  return (
    <div className={styles.pixelBoard}>
      {art.split("").map((cell, idx) => (
        // 클릭시 채우기 토글
        <button
          key={idx}
          type="button"
          className={`${styles.cell} ${cell === "#" ? styles.active : ""}`}
          onClick={() => toggleCell(idx)}
        >
          {cell === "#" ? "■" : "□"}
        </button>
      ))}
    </div>
  );
}

export default function LocalStorage() {
  // 도트 문자열 8자리
  const [art, setArt] = useState(".#..#...".slice(0, 8));

  // 현재 도트 문자열을 로컬 저장소에 저장
  function save() {
    localStorage.setItem(STORAGE_KEY, art);
  }

  // 로컬 저장소에 저장된 값이 있다면 그 값을 도트 문자열로 지정
  function load() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved !== null) setArt(saved);
  }

  // 도트 문자열을 초기화
  function clear() {
    setArt(EMPTY_ART);
  }

  return (
    <main className={styles.wrapper}>
      <PixelBoard art={art} onChange={setArt} />
      <div className={styles.actions}>
        <button
          type="button"
          className={`${styles.actionBtn} ${styles.saveBtn}`}
          onClick={save}
        >
          저장
        </button>
        <button
          type="button"
          className={`${styles.actionBtn} ${styles.clearBtn}`}
          onClick={clear}
        >
          비우기
        </button>
        <button
          type="button"
          className={`${styles.actionBtn} ${styles.loadBtn}`}
          onClick={load}
        >
          불러오기
        </button>
      </div>
    </main>
  );
}
