import { useState } from "react";
import "./04-todo-render-filtering.css";

// 할 일 객체들
const todos = [
  { id: 11, text: "수첩 챙기기", done: true },
  { id: 12, text: "사진 촬영", done: false },
  { id: 13, text: "화분에 물 주기", done: true },
  { id: 14, text: "우유 사기", done: false },
];

export default function TodoRenderFiltering() {
  // 완료 상태
  const [onlyDone, setOnlyDone] = useState(false);
  // 완료 항목 or 전체 항목
  const visible = onlyDone ? todos.filter((todo) => todo.done) : todos;
  return (
    <section className="todo-render-filtering">
      <h2>
        표시 {visible.length}개 / 전체 {todos.length}개
      </h2>
      <button
        onClick={() => setOnlyDone(!onlyDone)}
        className="todo-render-filtering__done-toggle"
      >
        {onlyDone ? "전체 보기" : "완료만 보기"}
      </button>
      <ul className="todo-render-filtering__list">
        {visible.map((todo) => (
          <li key={todo.id}>
            {todo.text} / {todo.done ? "완료" : "할 일"}
          </li>
        ))}
      </ul>
    </section>
  );
}
