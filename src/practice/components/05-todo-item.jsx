export default function TodoItem({ todo }) {
  return (
    <li key={todo.id} className="component-todo__todo-item">
      {todo.text} / {todo.date}
    </li>
  );
}
