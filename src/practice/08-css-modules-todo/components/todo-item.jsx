import styles from "./todo-item.module.css";

export default function TodoItem({ todo, picked, onPick }) {
  return (
    <li
      className={
        picked ? `${styles.picked} ${styles["todo-item"]}` : styles["todo-item"]
      }
    >
      <span className={todo.done ? styles.done : ""}>{todo.text}</span> {" / "}
      {todo.done ? "완료" : "할 일"}{" "}
      <button onClick={() => onPick(todo.id)} className={styles["pick-toggle"]}>
        {picked ? "선택됨" : "선택"}
      </button>
    </li>
  );
}
