import { useState, useEffect } from "react";
import styles from "./effect-cleanup-search.module.css";

export default function EffectCleanupSearch() {
  // 열림 상태
  const [open, setOpen] = useState(false);
  // ESC를 누른 횟수
  const [count, setCount] = useState(0);

  useEffect(() => {
    // 금고가 열려있다면 종료 (실제 동작: 닫혀 있을 때(!open) 조기 반환해 구독/타이머를 걸지 않음)
    if (!open) return;

    // 금고 닫기 함수 (cleanup에서 같은 참조로 removeEventListener 하기 위해 Effect 내부에 선언)
    function close(e) {
      if (e.key === "Escape") {
        setOpen(false);
        // 함수형 업데이트로 직전 값 기준 증가 -> count를 의존성 배열에서 제외 가능
        setCount((prev) => prev + 1);
      }
    }

    // 5초 후 금고 닫기(횟수 증가X) - 수동/ESC 닫힘 시 cleanup으로 취소해 지연 실행 방지
    const timer = setTimeout(() => {
      setOpen(false);
    }, 5000);

    // 키보드를 누르면 close 함수 실행 (외부 구독 등록)
    window.addEventListener("keydown", close);

    // 정리 함수 (재동기화 직전 또는 언마운트 시 이전 구독·타이머 해제)
    return () => {
      // 타이머 해제와 연결 이벤트 해제
      clearTimeout(timer);
      window.removeEventListener("keydown", close);
    };
  }, [open]); // open 변경 시에만 이전 cleanup 후 재구독

  return (
    <div className={styles.container}>
      <button onClick={() => setOpen(!open)}>
        {open ? "금고 닫기" : "금고 열기"}
      </button>
      {open && <p>금고 속 보물은 초콜릿입니다.</p>}
      <p>Escape 처리 횟수 {count}</p>
    </div>
  );
}
