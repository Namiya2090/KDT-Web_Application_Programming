import { useState } from "react";
import TodoItem from "./components/todo-item.jsx";
import TodoPanel from "./components/todo-panel.jsx";
import "./conditional-rendering-todo.css";

// 할 일 객체들
const todos = [
  { id: 11, date: "12/11", text: "수첩 챙기기", done: true },
  { id: 12, date: "12/12", text: "사진 촬영", done: false },
  { id: 13, date: "12/13", text: "화분에 물 주기", done: true },
  { id: 14, date: "12/14", text: "우유 사기", done: false },
];

// 선택한 일이 있으면 선택한 일의 상세 정보 표시
function Detail({ selected }) {
  if (!selected) return null;
  return (
    <span>
      {" "}
      선택한 일 {selected.date} / {selected.text}
    </span>
  );
}

export default function ConditionalRenderingTodo() {
  // 완료 상태 관리
  const [onlyDone, setOnlyDone] = useState(false);
  // 완료 항목이 있을 시 완료 항목만 표시 아니면 전체 표시
  const visible = onlyDone ? todos.filter((todo) => todo.done) : todos;
  // 선택 id 상태 관리
  const [selectedId, setSelectedId] = useState(null);
  // 등록된 할 일이 없으면 반환
  if (todos.length === 0) {
    return <p>등록된 할 일이 없습니다.</p>;
  }
  // 선택한 id
  const selected = todos.find((todo) => todo.id === selectedId);
  // 자식 컴포넌트에 전달할 콜백 함수
  const handlePick = (id) => setSelectedId(id);
  // 할 일 목록
  const list = (
    <ul>
      {visible.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          picked={todo.id === selectedId}
          onPick={handlePick}
        />
      ))}
    </ul>
  );
  return (
    <section className="conditional-rendering-todo">
      <button
        onClick={() => {
          setOnlyDone(!onlyDone);
          setSelectedId(null);
        }}
        className="conditional-rendering-todo__done-toggle"
      >
        {onlyDone ? "전체 보기" : "완료만 보기"}
      </button>
      {/* 선택한 항목이 있으면 선택 해제 버튼 표시 */}
      {selected && (
        <button onClick={() => setSelectedId(null)}>선택 해제</button>
      )}
      {/* 선택한 일의 상세 */}
      <Detail selected={selected} />
      <TodoPanel title="할 일 선택">
        {/* 완료한 일이 없으면 안내문이 나옴 */}
        {visible.length > 0 ? list : <p>완료한 일이 없습니다.</p>}
        {/* {visible.length && list}: 완료한 일이 없으면 0 출력 */}
        {/* {visible.length > 0 && list}: 완료한 일이 없으면 출력이 없어 무슨 일인지 모름 */}
      </TodoPanel>
    </section>
  );
}
