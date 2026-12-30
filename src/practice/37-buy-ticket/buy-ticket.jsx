import { useReducer, useState } from "react";
import Balance from "./components/balance.jsx";
import Tickets from "./components/tickets.jsx";
import Passes from "./components/passes.jsx";
import Cancel from "./components/cancel.jsx";
import styles from "./buy-ticket.module.css";
import budget from "./functions/budget.js";

export default function BuyTicket() {
  const [left, dispatch] = useReducer(budget, 6);
  const count = (6 - left) / 2; // 티켓 수

  const buy = () => dispatch({ type: "buy" }); // 구매
  const cancel = () => dispatch({ type: "cancel" }); // 취소
  const reset = () => dispatch({ type: "reset" }); // 초기화

  /*
    1. buy, cancel, reset 호출 시 dispatch 호출
    2. dispatch의 인자를 budget 함수의 매개 변수 action에 전달
    3. budget 함수에서 left와 action을 가지고 처리
    4. budget 함수의 반환값을 left에 지정
  */

  return (
    <main className={styles.container}>
      <Balance left={left} />
      <Tickets left={left} buy={buy} />
      <Passes count={count} />
      <Cancel left={left} count={count} cancel={cancel} reset={reset} />
    </main>
  );
}
