import { useState } from "react";
import "./01-click-counter.css";

function ClickCounter() {
  // 카운트 수 상태 지정
  const [count, setCount] = useState(0);

  function addOne() {
    setCount((n) => n + 1);
  }

  function minusOne() {
    setCount((n) => n - 1);
  }

  function resetCount() {
    setCount(0);
  }

  return (
    <section className="click-counter">
      <h1 className="click-counter__title">내 클릭 카운터</h1>
      <p className="cilck-counter__count">총 {count}회</p>
      <ul className="click-counter-button__list">
        <li>
          <button onClick={addOne}>+1</button>
        </li>
        <li>
          <button onClick={minusOne}>-1</button>
        </li>
        <li>
          <button onClick={resetCount}>Reset</button>
        </li>
      </ul>
    </section>
  );
}

export default ClickCounter;
