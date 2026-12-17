import { Fragment, useState } from "react";
import styles from "./key-todo.module.css";

// 할 일 목록
const todos = [
  { id: 11, date: "12/11", text: "수첩 챙기기", done: true },
  { id: 12, date: "12/12", text: "병원 예약", done: false },
  { id: 13, date: "12/13", text: "화분에 물 주기", done: true },
];

export default function KeyTodo() {
  // 순서 반전 상태 관리
  const [reversed, setReversed] = useState(false);
  // 순서가 반전이면 배열을 반전
  const rows = reversed ? [...todos].reverse() : todos;
  return (
    <section className={styles["key-todo"]}>
      {/* 반전 버튼 */}
      <button
        onClick={() => setReversed(!reversed)}
        className={styles.reverseBtn}
      >
        순서 뒤집기
      </button>

      {/* 할 일 목록 */}
      <dl>
        {rows.map((todo) => (
          // 두 개의 요소를 Fragment로 감싸기
          <Fragment key={todo.id}>
            <dt>{todo.text}</dt>
            <dd>
              {todo.date} <input placeholder="메모" size="7" />
            </dd>
          </Fragment>
        ))}
      </dl>
    </section>
  );
}
