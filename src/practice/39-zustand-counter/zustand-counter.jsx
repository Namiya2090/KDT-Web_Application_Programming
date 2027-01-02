import { create } from "zustand";
import styles from "./zustand-counter.module.css";

// 스토어 생성
const useCounter = create((set) => ({
  count: 0,
  plus: () => set((state) => ({ count: state.count + 1 })),
  minus: () => set((state) => ({ count: state.count - 1 })),
  reset: () => set((state) => ({ count: 0 })),
}));

// 스토어에서 count 값을 가져와 표시
function Value() {
  const count = useCounter((s) => s.count);
  return <output className={styles.count}>{count}</output>;
}

// 스토에서 더하기, 빼기, 초기화 함수를 가져와 버튼의 onClick에 설정
function Controls() {
  const plus = useCounter((s) => s.plus);
  const minus = useCounter((s) => s.minus);
  const reset = useCounter((s) => s.reset);
  return (
    <div className={styles.btnBox}>
      <button onClick={plus}>더하기</button>
      <button onClick={minus}>빼기</button>
      <button onClick={reset}>초기화</button>
    </div>
  );
}

export default function ZustandCounter() {
  return (
    <div className={styles.container}>
      <Value />
      <Controls />
    </div>
  );
}
