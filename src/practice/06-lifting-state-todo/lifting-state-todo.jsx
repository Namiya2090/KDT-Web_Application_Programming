import { useState } from "react";
import TodoItem from "./components/todo-item.jsx";
import TodoPanel from "./components/todo-panel.jsx";
import "./lifting-state-todo.css";

// 할 일 객체들
const todos = [
  { id: 11, date: "12/11", text: "수첩 챙기기", done: true },
  { id: 12, date: "12/12", text: "사진 촬영", done: false },
  { id: 13, date: "12/13", text: "화분에 물 주기", done: true },
  { id: 14, date: "12/14", text: "우유 사기", done: false },
];

export default function ComponentTodo() {
  // 선택된 id 상태 관리
  const [selectedId, setSelectedId] = useState(null);
  // 선택한 id
  const selected = todos.find((todo) => todo.id === selectedId);
  // 자식 컴포넌트에 전달할 콜백 함수
  const handlePick = (id) => setSelectedId(id);
  return (
    <section className="lifting-state-todo">
      <div className="lifting-state-todo__selected-todo">
        <p>
          {selected ? `${selected.date} / ${selected.text}` : "선택한 일 없음"}
        </p>
        {/* 선택한 할 일 모두 해제 */}
        <button type="button" onClick={() => setSelectedId(null)}>
          초기화
        </button>
      </div>
      <TodoPanel title="할 일 선택">
        <ul>
          {todos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              picked={todo.id === selectedId}
              onPick={handlePick}
            />
          ))}
        </ul>
      </TodoPanel>
    </section>
  );
}
