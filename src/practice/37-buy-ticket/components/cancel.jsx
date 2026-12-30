import styles from "../buy-ticket.module.css";

export default function Cancel({ left, count, cancel, reset }) {
  return (
    <div className={styles.cancelBox}>
      <button className={styles.payBtn} disabled={left >= 6} onClick={cancel}>
        한 장 취소
      </button>
      <button
        className={styles.payBtn}
        disabled={left >= 6 || count < 2}
        onClick={reset}
      >
        모두 취소
      </button>
    </div>
  );
}
