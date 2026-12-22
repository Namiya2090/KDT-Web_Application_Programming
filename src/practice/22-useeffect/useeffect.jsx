import { useState, useEffect } from "react";
import styles from "./useeffect.module.css";

function List({ done, setDone }) {
  // 체크 표시에 따라 0 또는 1
  const left = done ? 0 : 1;

  // 마운트 시 1회 설정함수 실행 + left가 바뀔 때마다 설정함수 재실행
  useEffect(() => {
    document.title = `문서 제목 / 남은 일 ${left}건`;
    // 정리 함수: left 변경 직전과 List 언마운트 시 실행
    return () => {
      document.title = "할 일";
    };
  }, [left]);

  return (
    <>
      <div className="field">
        <input
          id="done"
          type="checkbox"
          checked={done}
          onChange={() => setDone(!done)}
        />
        <label htmlFor="done">발표 준비</label>
      </div>
      <p>남은 일 {left}건</p>
    </>
  );
}

export default function UseEffect() {
  // 체크 여부
  const [done, setDone] = useState(false);
  // 목록 열림 여부
  const [open, setOpen] = useState(true);

  return (
    <section className={styles.useEffect}>
      {/* 목록 여닫기 버튼 */}
      <button onClick={() => setOpen(!open)}>
        {open ? "목록 닫기" : "목록 열기"}
      </button>
      {/* 목록이 열려 있으면 List 컴포넌트 표시 */}
      {open && <List done={done} setDone={setDone} />}
    </section>
  );
}
