import { Link, useLocation } from "react-router";
import styles from "../stage-detail.module.css";

// ConcertList 컴포넌트에서 각 공연 항목을 props로 받아옴
export default function ConcertCard({ show }) {
  const { search } = useLocation(); // 현재 URL의 쿼리 스트링
  const genreClass =
    show.genre === "재즈"
      ? styles.cardJazz
      : show.genre === "어쿠스틱"
        ? styles.cardAcoustic
        : show.genre === "밴드"
          ? styles.cardBand
          : "";

  return (
    <article className={`${styles.card} ${genreClass}`}>
      <Link className={styles.cardLink} to={"events/" + show.id + search}>
        <span className={styles.genre}>{show.genre}</span>
        <h2 className={styles.cardTitle}>{show.title}</h2>
        <p className={styles.cardMeta}>
          {show.city} / {show.date}
        </p>
      </Link>
    </article>
  );
}
