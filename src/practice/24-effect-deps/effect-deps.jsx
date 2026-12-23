import { useState, useEffect } from "react";
import styles from "./effect-deps.module.css";

export default function EffectDeps() {
  const [roomId, setRoomId] = useState("general");
  const [draft, setDraft] = useState("");
  const [notice, setNotice] = useState("동작 없음");

  useEffect(() => {
    // 1. Effect 실행(동기화): 현재 roomId 기준으로 외부 채팅방 연결을 연다.
    setNotice(`[연결] ${roomId} 방에 입장`);
    console.log(`[연결] ${roomId} 방에 입장`);

    // 2. cleanup: roomId가 바뀌거나 언마운트될 때 이전 연결을 먼저 끊는다.
    return () => {
      console.log(`[해제] ${roomId} 방에서 퇴장`);
    };
  }, [roomId]); // roomId가 Object.is 기준으로 달라질 때만 cleanup -> 재동기화 실행

  return (
    <div className={styles.container}>
      <button className={styles.button} onClick={() => setRoomId("general")}>
        general
      </button>
      <button className={styles.button} onClick={() => setRoomId("react")}>
        react
      </button>

      {/* draft가 바뀌어 리렌더링되어도 roomId가 같으면 Effect는 재동기화되지 않음 */}
      <input
        className={styles.input}
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        placeholder="메시지 입력(재동기화 X)"
      />
      <p className={styles.notice}>{notice}</p>
    </div>
  );
}
