import ConcertCard from "./concert-card";
import styles from "../stage-detail.module.css";

// Home 컴포넌트에서 표시할 공연 항목들을 props로 받아옴
export default function ConcertList({ rows }) {
  // 공연 목록이 없을때
  if (rows.length === 0) {
    return <p className={styles.emptyMessage}>검색 결과가 없습니다.</p>;
  }
  return (
    <div className={styles.list}>
      {/* 받은 공연 항목들을 차례대로 ConcertCard 컴포넌트에 전달 */}
      {rows.map((show) => (
        <ConcertCard key={show.id} show={show} />
      ))}
    </div>
  );
}
