import { useState } from "react";
import styles from "./render-commit-todo.module.css";

// 할 일 목록
const todos = [
  { id: 11, date: "12/11", text: "수첩 챙기기", done: true },
  { id: 12, date: "12/12", text: "병원 예약", done: false },
  { id: 13, date: "12/13", text: "화분에 물 주기", done: true },
  { id: 14, date: "12/14", text: "산책", done: false },
];

export default function RenderCommitTodo() {
  // 선택 상태 관리
  const [picked, setPicked] = useState(false);
  // 원본 배열로 새 배열을 만들어 항목 추가
  const rows = [...todos, { id: 15, text: "물병 챙기기" }];
  // StrictMode에서 몇 번 출력되는지 확인
  console.log("App 계산");
  return (
    <section className={styles["render-commit-todo"]}>
      {/* 선택 버튼 */}
      <button onClick={() => setPicked(!picked)} className={styles.selectBtn}>
        {picked ? "선택 해제" : "첫 행 선택"}
      </button>

      {/* 할 일 목록 */}
      <ol style={{ lineHeight: 1.25, margin: 0 }} className={styles.todoList}>
        {rows.map((todo, i) => (
          <li key={todo.id}>
            {picked && i === 0 ? "[선택됨] " : ""}
            {todo.text}
          </li>
        ))}
      </ol>
    </section>
  );
}
