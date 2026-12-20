import { useState, useRef } from "react";
import styles from "./timer.module.css";

export default function Timer() {
  // 이름
  const [name, setName] = useState("");
  // 남은 시간
  const [left, setLeft] = useState(0);
  // 입력 요소 참조
  const inputRef = useRef(null);
  // 타이머 아이디
  const timerId = useRef(null);

  // 타이머 시작 함수
  function start() {
    // 타이머 시작전 타이머 정리
    clearInterval(timerId.current);

    // 남은 시간
    let remaining = 15;
    // 남은 시간 설정
    setLeft(remaining);

    // 남은시간이 1초마다 1씩 줄어들고 0이 되면 멈추는 타이머 설정
    timerId.current = setInterval(() => {
      remaining -= 1;
      setLeft(remaining);
      if (remaining === 0) cancel();
    }, 1000);
  }

  // 타이머 해제 함수
  function cancel() {
    // 타이머 해제
    clearInterval(timerId.current);
    // 타이머 아이디 초기화
    timerId.current = null;
    // 남은 시간 초기화
    setLeft(0);
    // 취소 시 입력 요소에 포커싱
    inputRef.current?.focus();
  }

  return (
    <section className={styles.useref}>
      <label>
        이름{" "}
        <input
          ref={inputRef}
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </label>
      <p>남은 시간 {left}초</p>
      <div className={styles.btnBox}>
        <button onClick={start} disabled={left > 0}>
          15초 시작
        </button>
        <button onClick={cancel} disabled={left === 0}>
          취소
        </button>
      </div>
    </section>
  );
}
