import styles from "../buy-ticket.module.css";

export default function Tickets({ left, buy }) {
  return (
    <section className={styles.card}>
      <div className={styles.routeInfo}>
        <small className={styles.stationSub}>강릉행 예매처</small>
        <b className={styles.departure}>서울 출발 09:00</b>
      </div>
      {/* 2만원 이상일때만 구매 가능 */}
      <button className={styles.payBtn} disabled={left < 2} onClick={buy}>
        2만원 결제
      </button>
    </section>
  );
}
