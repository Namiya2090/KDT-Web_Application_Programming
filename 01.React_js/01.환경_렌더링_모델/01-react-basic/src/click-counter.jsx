import { useState } from "react";
import "./click-counter.css";

function ClickCounter() {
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
    <div className="click-counter__container">
      <h1 className="click-counter__title">내 클릭 카운터</h1>
      <p className="count">총 {count}회</p>
      <ul className="count-button__list">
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
    </div>
  );
}

export default ClickCounter;
