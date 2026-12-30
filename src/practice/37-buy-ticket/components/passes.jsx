import styles from "../buy-ticket.module.css";

export default function Passes({ count }) {
  return (
    <article className={styles.passesRow}>
      <span className={styles.passesLabel}>승차권 {count}장</span>
      {[1, 2, 3].slice(0, count).map((seat) => (
        <span className={styles.ticketBox} key={seat}>
          {seat}번석
        </span>
      ))}
    </article>
  );
}
