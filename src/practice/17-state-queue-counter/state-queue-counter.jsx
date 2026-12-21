import { useState } from "react";
import styles from "./state-queue-counter.module.css";

export default function StateQueueCounter() {
  // 양말 갯수
  const [count, setCount] = useState(0);

  // 양말 1개 추가
  function addOne() {
    setCount((n) => n + 1);
  }

  // 양말 1세트 추가
  function addSet() {
    addOne();
    addOne();
    addOne();
  }

  return (
    <section className={styles.StateQueueCounter}>
      <strong className={styles.priceNotice}>면 양말 한 켤레 3000원</strong>
      <div className={styles.btnBox}>
        <button onClick={addOne}>한 켤레 추가</button>
        <button onClick={addSet}>세 켤레 추가</button>
      </div>
      <div className={styles.buyData}>
        <p>주문 수량 {count}켤레</p>
        <p>합계 {count * 3000}원</p>
      </div>
      <div className={styles.progressBox}>
        <progress value={count} max={4} />
        <strong>{count >= 4 ? "무료 배송" : "네 켤레부터 무료 배송"}</strong>
      </div>
    </section>
  );
}
