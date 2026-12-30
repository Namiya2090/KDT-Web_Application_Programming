import styles from "../buy-ticket.module.css";

export default function Balance({ left }) {
  return (
    <header className={styles.wallet}>
      여행 지갑
      <b className={styles.balance}>잔액 {left}만원</b>
    </header>
  );
}
