import { useState } from "react";
import styles from "./array-update.module.css";

// 항목의 정보를 담은 객체
const initial = [
  { id: 1, title: "발표 준비", done: true, owner: "한보리" },
  { id: 2, title: "발표 준비", done: false, owner: "박모카" },
];

export default function ArrayUpdate() {
  // 항목
  const [tasks, setTasks] = useState(initial);
  // 완료만 보기 토글
  const [only, setOnly] = useState(false);

  // 항목 업데이트 함수
  function update(id, patch) {
    setTasks((old) =>
      // tasks의 항목들 중 넘겨준 id 값을 가지고 있는 항목의 속성을 patch로 덮어쓰기
      old.map((task) => (task.id === id ? { ...task, ...patch } : task)),
    );
  }

  return (
    <section className={styles.arrayUpdate}>
      <div className="field">
        <input
          id="only"
          type="checkbox"
          checked={only}
          onChange={(e) => setOnly(e.target.checked)}
        />
        <label htmlFor="only">완료만 보기</label>
      </div>
      {tasks
        // only가 false면 전체 항목을 true이면 완료 항목만 보기
        .filter((task) => !only || task.done)
        .map((task) => (
          <article key={task.id}>
            <div className={styles.field}>
              {task.id}번 {task.owner}{" "}
              <div>
                <input
                  id={`done-${task.id}`}
                  type="checkbox"
                  checked={task.done}
                  onChange={() => update(task.id, { done: !task.done })}
                />
                <label htmlFor={`done-${task.id}`}>완료</label>
              </div>
            </div>
            <div className={styles.titleBox}>
              <label htmlFor={`title-${task.id}`}>제목</label>
              <input
                id={`title-${task.id}`}
                value={task.title}
                onChange={(e) => update(task.id, { title: e.target.value })}
              />
              <button
                type="button"
                onClick={() =>
                  update(task.id, { title: "다시 준비", done: false })
                }
              >
                다시 준비
              </button>
            </div>
          </article>
        ))}
    </section>
  );
}
