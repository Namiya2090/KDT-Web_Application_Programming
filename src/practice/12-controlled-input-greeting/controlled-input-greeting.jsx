import { useState } from "react";
import styles from "./controlled-input-greeting.module.css";

export default function ControlledInputGreeting() {
  // 이름 상태 관리
  const [name, setName] = useState("");
  // 제출 결과 메시지 상태 관리
  const [message, setMessage] = useState("제출 전");
  // 중요 메시지 체크 상태 관리
  const [urgent, setUrgent] = useState(false);

  // 환영 글
  const greeting = `안녕하세요, ${name}님`;
  // 메모 종류 글
  const urgentMessage = urgent ? "중요한 메모" : "일반 메모";
  // 제출 결과 메시지가 초기값과 환영글이랑 다르면 변경을 한 것으로 간주
  const changed = message !== "제출 전" && message !== greeting;

  function send(event) {
    // 기본 이벤트 제거
    event.preventDefault();
    // send와 연결된 요소
    const form = event.currentTarget;
    // form 요소 안 요소들의 입력값을 키와 값 쌍으로 저장
    const data = new FormData(form);
    // 입력값을 가져와 제출 결과 메시지로 설정
    setMessage(`안녕하세요, ${data.get("name")}님`);
  }

  return (
    <form onSubmit={send} className={styles.form}>
      <div className={styles.inputField}>
        <label>
          이름{" "}
          <input
            name="name"
            value={name}
            // 입력시마다 상태 변경
            onChange={(event) => setName(event.target.value)}
          />
        </label>
        <button type="submit">인사하기</button>
      </div>
      <label>
        중요{" "}
        <input
          type="checkbox"
          name="urgent"
          checked={urgent}
          onChange={(event) => setUrgent(event.target.checked)}
        />
      </label>
      <p className={styles.stateMessage}>
        <span>
          <strong>미리보기</strong> {greeting}
        </span>
        <span>
          <strong>제출 결과</strong> {message}
        </span>
        <span>
          <strong>메모 종류</strong> {urgentMessage}
        </span>
      </p>
      <span role="status">{changed && "수정 후 미제출"}</span>
    </form>
  );
}
