import { useRef, useState } from "react";
import styles from "./array-add-delete.module.css";

const initial = [
  { id: 1, title: "러닝화" },
  { id: 2, title: "양말" },
];

export default function ArrayAddDelete() {
  // 초기 상품 목록을 initial로 설정
  const [items, setItems] = useState(initial);
  // 제어 입력
  const [text, setText] = useState("");
  // 후에 추가할 상품들의 아이디
  const nextId = useRef(3);

  // 상품 추가 함수
  function add(event) {
    // 기본 이벤트 제거
    event.preventDefault();

    // 입력한 내용을 상품명으로 설정, 입력 내용이 없다면 종료
    const title = text.trim();
    if (!title) return;

    // 추가할 상품의 객체를 만든 후 ID 업데이트
    const item = { id: nextId.current, title };
    nextId.current += 1;

    // 기존 상품 배열에 item 객체를 추가하고 입력창을 초기화
    setItems((old) => [...old, item]);
    setText("");
  }

  // 상품 삭제 함수
  function remove(id) {
    setItems((old) => old.filter((item) => item.id !== id));
  }

  return (
    <section className={styles.arrayAddDelete}>
      <form onSubmit={add} className={styles.form}>
        <label htmlFor="task">사고 싶은 상품</label>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          id="task"
        />
        <button>추가</button>
      </form>
      <ul className={styles.prodList}>
        {items.map((item) => (
          <li key={item.id}>
            {item.id}번 {item.title}
            <button onClick={() => remove(item.id)}>삭제</button>
          </li>
        ))}
      </ul>
    </section>
  );
}
