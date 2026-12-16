export default function TodoItem({ todo, picked, onPick }) {
  return (
    <li className="lifting-state-todo__todo-item">
      {todo.date} / {todo.text}{" "}
      <button onClick={() => onPick(todo.id)}>
        {picked ? "선택됨" : "선택"}
      </button>
    </li>
  );
}
