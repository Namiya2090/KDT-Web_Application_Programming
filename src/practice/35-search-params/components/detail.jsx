import { Link, useParams } from 'react-router'
import { songs } from '../data/songs.js'
import styles from "./detail.module.css";
​
export function Detail() {
  const { songId } = useParams()
  const song = songs.find(item => String(item.id) === songId)
  if (!song) return <Link to="/">음악 검색으로 돌아가기</Link>
  return (
    <article className={styles.article}>
      <span className={`${styles.album} ${styles["album" + (song.id % 3)]}`} aria-hidden="true" />
      <strong className={styles.title}>{song.title}</strong>
      <p className={styles.meta}>{song.artist} / {song.time}</p>
      <p className={styles.hint}>뒤로를 누르면 직전 검색 결과로 돌아갑니다.</p>
    </article>
  )
}