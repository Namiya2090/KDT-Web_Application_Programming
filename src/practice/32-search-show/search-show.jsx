import { useEffect, useState } from "react";
import styles from "./search-show.module.css";

const SERVER_URL = "https://api.mylecture.kr/api/17/concerts?";

export default function SearchShow() {
  const [rows, setRows] = useState([]); // 공연 목록
  const [totalCount, setTotalCount] = useState(0); // 전체 공연 개수
  const [page, setPage] = useState(1); // 페이지
  const [sort, setSort] = useState("date"); // 정렬 조건
  const [draft, setDraft] = useState(""); // 입력한 검색어
  const [q, setQ] = useState(""); // 검색할 검색어
  const [status, setStatus] = useState("loading"); // 현재 상태
  const [retry, setRetry] = useState(0); // 에러로 인한 재요청 횟수

  useEffect(() => {
    async function load() {
      setStatus("loading"); // 상태를 로딩중으로 변경
      try {
        // 쿼리 스트링으로 사이즈, 페이지, 정렬 조건, 검색어, 에러로 인한 재요청 횟수를 지정
        const params = new URLSearchParams({ q, sort, page, size: 3, retry });
        const response = await fetch(SERVER_URL + params);
        if (!response.ok) throw new Error("공연 요청 실패"); // 서버 응답 실패 시 오류 던짐
        const data = await response.json();
        setRows(data.items);
        setTotalCount(data.totalCount);
        setStatus("ready"); // 상태를 준비로 변경
      } catch {
        setStatus("error");
      }
    }
    load(); // 첫 요청 보내기
  }, [q, sort, page, retry]); // 의존성의 값이 달라지면 재요청

  // 공연 검색 함수
  function search(event) {
    event.preventDefault();
    setRetry(0); // 의존성을 변경했으므로 초기화
    setQ(draft.trim());
    setPage(1); // 의존성을 변경했으므로 초기화
  }

  // 정렬 조건 변경 함수
  function changeSort(event) {
    setSort(event.target.value);
    setPage(1); // 의존성을 변경했으므로 초기화
  }

  const pages = Math.ceil(totalCount / 3); // 페이지 쪽수
  const loading = status === "loading"; // 상태가 로딩중인가

  return (
    <main className={styles.page}>
      <h1 className={styles.title}>공연 찾기</h1>
      <div className={styles.toolbar}>
        {/* 공연 검색 */}
        <form className={styles.searchForm} onSubmit={search}>
          <label htmlFor="concert" className={styles.label}>
            공연명
          </label>
          <input
            id="concert"
            className={styles.input}
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
          />
          {/* 로딩중일때 비활성화 */}
          <button type="submit" className={styles.submitBtn} disabled={loading}>
            검색
          </button>
        </form>
        {/* 정렬 조건 */}
        <label htmlFor="sort" className={styles.label}>
          정렬
        </label>
        {/* 로딩중일때 비활성화 */}
        <select
          id="sort"
          className={styles.select}
          value={sort}
          onChange={changeSort}
          disabled={loading}
        >
          <option value="date">날짜순</option>
          <option value="price">낮은 가격순</option>
        </select>
      </div>
      {/* status 값에 따른 안내 or 공연 표시 */}
      {loading && (
        <p role="status" className={styles.statusText}>
          공연을 불러오는 중입니다.
        </p>
      )}
      {status === "error" && (
        <p role="alert" className={styles.errorBox}>
          공연을 불러오지 못했습니다.
          {/* 공연 요청 실패 시 다시 요청 */}
          <button
            type="button"
            className={styles.retryBtn}
            onClick={() => setRetry(retry + 1)}
          >
            다시 시도
          </button>
        </p>
      )}
      {status === "ready" && rows.length === 0 && (
        <p role="status" className={styles.statusText}>
          표시할 공연이 없습니다.
        </p>
      )}
      {status === "ready" && rows.length > 0 && (
        <section>
          {/* 쪽수 */}
          <p className={styles.summary}>
            총 {totalCount}건 중 {page} / {pages}쪽
          </p>
          <div className={styles.list}>
            {rows.map((row) => (
              <article key={row.id} className={styles.card}>
                {/* 공연 내용 표시 */}
                <strong className={styles.cardTitle}>{row.title}</strong>
                <time dateTime={row.date} className={styles.cardDate}>
                  {row.date}
                </time>
                <span className={styles.cardPrice}>{row.price}원</span>
              </article>
            ))}
          </div>
          {/* 이전 페이지 and 다음 페이지 */}
          <nav aria-label="공연 목록" className={styles.pagination}>
            <button
              type="button"
              className={styles.pageBtn}
              disabled={page === 1}
              onClick={() => setPage(page - 1)}
            >
              이전
            </button>
            <button
              type="button"
              className={styles.pageBtn}
              disabled={page === pages}
              onClick={() => setPage(page + 1)}
            >
              다음
            </button>
          </nav>
        </section>
      )}
    </main>
  );
}
