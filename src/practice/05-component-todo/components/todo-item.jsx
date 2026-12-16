export default function TodoItem({ todo }) {
  return (
    <li>
      {todo.text} / {todo.date}
    </li>
  );
}
