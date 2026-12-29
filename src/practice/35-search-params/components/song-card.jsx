import { Link } from "react-router";
import styles from "./song-card.module.css";

export function SongCard({ song }) {
  return (
    <Link to={"songs/" + song.id} className={styles.song}>
      <span
        className={`${styles.album} ${styles["album" + (song.id % 3)]}`}
        aria-hidden="true"
      />
      <strong className={styles.title}>{song.title}</strong>
      <span className={styles.artist}>{song.artist}</span>
      <small className={styles.time}>{song.time}</small>
    </Link>
  );
}
