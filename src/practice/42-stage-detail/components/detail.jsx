import { Link, useLocation, useParams } from "react-router";
import useConcert from "../hooks/useConcert.js";
import styles from "../stage-detail.module.css";

export default function Detail() {
  const { id } = useParams(); // URL 경로 파라미터에서 상세 대상 id 추출
  const { search } = useLocation(); // 쿼리 스트링
  const { status, show, retry } = useConcert(id);
  const back = (
    <Link className={styles.backLink} to={"/42-state-detail" + search}>
      목록으로 돌아가기
    </Link>
  ); // 목록으로 돌아가도 검색 내용 유지

  // 상태 머신에 따른 화면 표시
  if (status === "loading") {
    return <main className={styles.main}>공연을 불러오는 중입니다.</main>;
  }
  if (status === "missing") {
    return (
      <main className={`${styles.main} ${styles.statusMessage}`}>
        없는 공연입니다. {back}
      </main>
    );
  }
  if (status === "error") {
    return (
      <main className={`${styles.main} ${styles.statusMessage}`}>
        <p>공연을 불러오지 못했습니다.</p>
        <button className={styles.retryButton} onClick={retry}>
          다시 시도
        </button>{" "}
        {back}
      </main>
    );
  }

  return (
    <main className={styles.main}>
      {back}
      <article className={styles.detailCard}>
        <h1 className={styles.detailTitle}>{show.title}</h1>
        <p className={styles.detailMeta}>
          {show.city} / {show.date}
        </p>
        <p className={styles.detailRow}>
          <strong>공연장</strong> {show.hall}
        </p>
        <p className={styles.detailRow}>
          <strong>공연 시간</strong> {show.runtime}분
        </p>
        <p className={styles.detailRow}>
          <strong>관람 안내</strong> {show.guide}
        </p>
      </article>
    </main>
  );
}
