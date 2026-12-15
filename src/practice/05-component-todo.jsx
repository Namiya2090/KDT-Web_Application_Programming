import TodoItem from "./components/05-todo-item.jsx";
import TodoPanel from "./components/05-todo-panel.jsx";
import "./05-component-todo.css";

// 할 일 객체들
const todos = [
  { id: 11, date: "12/11", text: "수첩 챙기기", done: true },
  { id: 12, date: "12/12", text: "사진 촬영", done: false },
  { id: 13, date: "12/13", text: "화분에 물 주기", done: true },
  { id: 14, date: "12/14", text: "우유 사기", done: false },
];

export default function ComponentTodo() {
  // 완료된 할 일들
  const completed = todos.filter((todo) => todo.done);
  return (
    <section className="component-todo">
      {/* props 전달(title, children) */}
      <TodoPanel title="전체">
        <ul>
          {todos.map((todo) => (
            <TodoItem key={todo.id} todo={todo} />
          ))}
        </ul>
      </TodoPanel>
      <TodoPanel title="완료">
        <ul>
          {completed.map((todo) => (
            <TodoItem key={todo.id} todo={todo} />
          ))}
        </ul>
      </TodoPanel>
    </section>
  );
}
