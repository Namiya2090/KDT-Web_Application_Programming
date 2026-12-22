import { useState } from "react";
import styles from "./derived-state.module.css";

const initial = [
  { id: 1, title: "발표 준비", done: true },
  { id: 2, title: "발표 준비", done: false },
];

export default function DerivedState() {
  // 전체 항목
  const [tasks, setTasks] = useState(initial);
  // 선택한 아이디
  const [id, select] = useState(null);
  // 완료만 보기 토글
  const [only, setOnly] = useState(false);

  // 완료 항목 개수
  const count = tasks.filter((task) => task.done).length;
  // 완료만 보기 시 완료한 항목만 보여주기
  const visible = only ? tasks.filter((task) => task.done) : tasks;

  // 선택한 아이디의 항목
  const selected = tasks.find((task) => task.id === id);
  // 선택된 항목이 있으면 상세 정보 띄우기
  const detail = selected
    ? `${selected.id}번 ${selected.title} / ${selected.done ? "완료" : "미완료"}`
    : "선택한 일 없음";

  return (
    <section className={styles.derivedState}>
      <strong>
        완료 {count}건 / 남은 일 {tasks.length - count}
      </strong>
      <div className="field">
        <input
          id="only"
          type="checkbox"
          checked={only}
          onChange={() => setOnly(!only)}
        />
        <label htmlFor="only">완료만 보기</label>
      </div>
      {visible.length === 0 && <p>표시할 일 없음</p>}
      {visible.map((task) => (
        <article key={task.id} className={styles.task}>
          <button onClick={() => select(task.id)}>
            {task.id}번 {task.title}
          </button>
          <div className="field">
            <input
              id={`done-${task.id}`}
              type="checkbox"
              checked={task.done}
              onChange={() =>
                setTasks(
                  tasks.map((x) =>
                    x.id === task.id ? { ...x, done: !x.done } : x,
                  ),
                )
              }
            />
            <label htmlFor={`done-${task.id}`}>완료</label>
          </div>
          <button
            onClick={() => setTasks(tasks.filter((x) => x.id !== task.id))}
          >
            삭제
          </button>
        </article>
      ))}
      <p role="status">상세 정보 / {detail}</p>
    </section>
  );
}
